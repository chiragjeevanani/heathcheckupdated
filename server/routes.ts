import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { analyzeSymptoms } from "./services/symptomAnalysis";
import { insertSymptomEntrySchema, AnalysisResult } from "@shared/schema";
import { z } from "zod";

// Validation schema for symptom analysis request
const analyzeSymptomSchema = z.object({
  symptoms: z.array(z.string()).min(1, "At least one symptom is required"),
  duration: z.string().min(1, "Duration is required"),
  severity: z.enum(["mild", "moderate", "severe"]),
  additionalSymptoms: z.array(z.string()).default([])
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Symptom analysis endpoint
  app.post("/api/analyze-symptoms", async (req, res) => {
    try {
      const validatedData = analyzeSymptomSchema.parse(req.body);
      
      // Perform AI analysis
      const analysis = await analyzeSymptoms(validatedData);
      
      // Store the symptom entry with analysis
      const symptomEntry = await storage.createSymptomEntry({
        symptoms: validatedData.symptoms,
        duration: validatedData.duration,
        severity: validatedData.severity,
        additionalSymptoms: validatedData.additionalSymptoms,
        analysis: analysis
      });
      
      res.json({ 
        id: symptomEntry.id,
        analysis,
        timestamp: symptomEntry.createdAt
      });
      
    } catch (error) {
      console.error('Error in symptom analysis:', error);
      
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          error: "Invalid input data", 
          details: error.issues 
        });
      } else {
        res.status(500).json({ 
          error: "Failed to analyze symptoms",
          message: "Please try again or consult a healthcare professional" 
        });
      }
    }
  });

  // Get symptom history
  app.get("/api/symptom-history", async (req, res) => {
    try {
      const entries = await storage.getSymptomEntriesByUserId();
      
      // Transform entries for frontend
      const historyEntries = entries.map(entry => {
        const analysis = entry.analysis as AnalysisResult | null;
        return {
          id: entry.id,
          symptoms: entry.symptoms,
          duration: entry.duration,
          severity: entry.severity,
          additionalSymptoms: entry.additionalSymptoms || [],
          topCategory: analysis?.categories?.[0]?.name || 'Unknown',
          confidence: Math.round((analysis?.categories?.[0]?.confidence || 0) * 100),
          createdAt: entry.createdAt
        };
      });
      
      res.json(historyEntries);
      
    } catch (error) {
      console.error('Error fetching symptom history:', error);
      res.status(500).json({ 
        error: "Failed to fetch history",
        message: "Please try again later" 
      });
    }
  });

  // Get specific symptom entry
  app.get("/api/symptom-entry/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const entry = await storage.getSymptomEntry(id);
      
      if (!entry) {
        res.status(404).json({ error: "Symptom entry not found" });
        return;
      }
      
      res.json(entry);
      
    } catch (error) {
      console.error('Error fetching symptom entry:', error);
      res.status(500).json({ 
        error: "Failed to fetch symptom entry",
        message: "Please try again later" 
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "healthy", 
      timestamp: new Date().toISOString(),
      services: {
        ai: process.env.GEMINI_API_KEY ? "configured" : "missing"
      }
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
