import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Symptom Entry Schema
export const symptomEntries = pgTable("symptom_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  symptoms: jsonb("symptoms").notNull(), // Array of symptom strings
  duration: text("duration").notNull(), // "1-2 days", "3-7 days", etc.
  severity: text("severity").notNull(), // "mild", "moderate", "severe"
  additionalSymptoms: jsonb("additional_symptoms"), // Array of additional symptoms
  analysis: jsonb("analysis"), // AI analysis results
  createdAt: timestamp("created_at").defaultNow(),
});

// Symptom categories for analysis
export const symptomCategories = [
  "Common Cold",
  "Seasonal Allergy",
  "Flu",
  "Digestive Issues",
  "Migraine",
  "Respiratory Issues",
  "Skin Conditions",
  "Other"
] as const;

export const severityLevels = ["mild", "moderate", "severe"] as const;
export const durationOptions = [
  "Less than 1 day",
  "1-2 days",
  "3-7 days",
  "1-2 weeks",
  "More than 2 weeks"
] as const;

export const insertSymptomEntrySchema = createInsertSchema(symptomEntries).omit({
  id: true,
  createdAt: true,
});

export type InsertSymptomEntry = z.infer<typeof insertSymptomEntrySchema>;
export type SymptomEntry = typeof symptomEntries.$inferSelect;
export type SymptomCategory = typeof symptomCategories[number];
export type SeverityLevel = typeof severityLevels[number];
export type DurationOption = typeof durationOptions[number];

// Analysis result type
export type AnalysisResult = {
  categories: {
    name: SymptomCategory;
    confidence: number;
    description: string;
  }[];
  redFlags: string[];
  selfCareRecommendations: string[];
  seekMedicalAttention: boolean;
};
