import { GoogleGenAI } from "@google/genai";
import { AnalysisResult, SymptomCategory } from "@shared/schema";
import { z } from "zod";

// Initialize Gemini AI client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

// Valid symptom category names
const validCategories = [
  "Common Cold",
  "Seasonal Allergy", 
  "Flu",
  "Digestive Issues",
  "Migraine",
  "Respiratory Issues",
  "Skin Conditions",
  "Other"
] as const;

// Validation schema for Gemini AI response
const GeminiResponseSchema = z.object({
  categories: z.array(z.object({
    name: z.enum(validCategories),
    confidence: z.number().min(0).max(1),
    description: z.string()
  })),
  redFlags: z.array(z.string()),
  selfCareRecommendations: z.array(z.string()),
  seekMedicalAttention: z.boolean()
});

interface SymptomAnalysisInput {
  symptoms: string[];
  duration: string;
  severity: string;
  additionalSymptoms: string[];
}

export async function analyzeSymptoms(input: SymptomAnalysisInput): Promise<AnalysisResult> {
  try {
    const systemPrompt = `You are an expert medical AI assistant designed to help users understand their symptoms. You provide educational information only, not medical diagnoses.

CRITICAL SAFETY RULES:
1. ALWAYS emphasize this is educational information, not medical advice
2. ALWAYS recommend consulting healthcare professionals for proper evaluation
3. NEVER provide specific medical diagnoses - only general categories
4. ALWAYS include red flag warnings for serious symptoms

Your task is to analyze symptoms and provide:
1. Possible condition categories (like "Common Cold", "Seasonal Allergy", etc.)
2. Emergency warning signs
3. Self-care recommendations
4. Clear guidance on when to seek medical attention

Respond ONLY with valid JSON in this exact format:
{
  "categories": [
    {
      "name": "category_name",
      "confidence": 0.75,
      "description": "brief explanation"
    }
  ],
  "redFlags": ["warning1", "warning2"],
  "selfCareRecommendations": ["recommendation1", "recommendation2"],
  "seekMedicalAttention": boolean
}

Available categories: Common Cold, Seasonal Allergy, Flu, Digestive Issues, Migraine, Respiratory Issues, Skin Conditions, Other

Red flag symptoms requiring immediate attention: chest pain, severe shortness of breath, high fever (>103°F), severe headache with neck stiffness, difficulty swallowing, persistent vomiting, severe abdominal pain, signs of dehydration, altered mental state, difficulty breathing.`;

    const userPrompt = `Please analyze these symptoms:

Primary symptoms: ${input.symptoms.join(', ')}
Duration: ${input.duration}
Severity: ${input.severity}
${input.additionalSymptoms.length > 0 ? `Additional symptoms: ${input.additionalSymptoms.join(', ')}` : ''}

Provide educational information about possible condition categories, safety warnings, and self-care recommendations.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            categories: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  confidence: { type: "number" },
                  description: { type: "string" }
                },
                required: ["name", "confidence", "description"]
              }
            },
            redFlags: {
              type: "array",
              items: { type: "string" }
            },
            selfCareRecommendations: {
              type: "array",
              items: { type: "string" }
            },
            seekMedicalAttention: { type: "boolean" }
          },
          required: ["categories", "redFlags", "selfCareRecommendations", "seekMedicalAttention"]
        }
      },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
    });

    const rawJson = response.text;
    if (!rawJson) {
      throw new Error("Empty response from Gemini AI");
    }

    // Log successful response without exposing user data
    console.log('Gemini AI response received successfully');

    let parsedResponse;
    try {
      parsedResponse = JSON.parse(rawJson);
    } catch (parseError) {
      console.error('Failed to parse Gemini response as JSON:', parseError);
      throw new Error("Invalid JSON response from Gemini AI");
    }

    // Validate the response structure
    const validationResult = GeminiResponseSchema.safeParse(parsedResponse);
    if (!validationResult.success) {
      console.error('Gemini response validation failed:', validationResult.error);
      throw new Error("Invalid response structure from Gemini AI");
    }

    const analysisResult: AnalysisResult = validationResult.data;
    
    // Validate and sort categories by confidence
    analysisResult.categories = analysisResult.categories
      .filter(cat => cat.confidence >= 0.1) // Filter out very low confidence
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 4); // Limit to top 4 categories

    // Enhanced emergency detection logic
    const emergencySymptoms = [
      'chest pain', 'shortness of breath', 'difficulty breathing', 
      'severe headache', 'confusion', 'loss of consciousness',
      'severe abdominal pain', 'persistent vomiting', 'high fever'
    ];
    
    const hasEmergencySymptoms = [...input.symptoms, ...input.additionalSymptoms]
      .some(symptom => 
        emergencySymptoms.some(emergency => 
          symptom.toLowerCase().includes(emergency.toLowerCase())
        )
      );

    // Override seek medical attention for severe cases
    if (input.severity === 'severe' || hasEmergencySymptoms) {
      analysisResult.seekMedicalAttention = true;
      
      if (!analysisResult.redFlags.some(flag => 
        flag.toLowerCase().includes('emergency') || 
        flag.toLowerCase().includes('seek immediate')
      )) {
        analysisResult.redFlags.unshift(
          "Given the severity of your symptoms, seek medical evaluation promptly"
        );
      }
    }

    return analysisResult;

  } catch (error) {
    console.error('Error analyzing symptoms:', error);
    
    // Emergency symptom detection for fallback (same logic as main path)
    const emergencySymptoms = [
      'chest pain', 'shortness of breath', 'difficulty breathing', 
      'severe headache', 'confusion', 'loss of consciousness',
      'severe abdominal pain', 'persistent vomiting', 'high fever'
    ];
    
    const hasEmergencySymptoms = [...input.symptoms, ...input.additionalSymptoms]
      .some(symptom => 
        emergencySymptoms.some(emergency => 
          symptom.toLowerCase().includes(emergency.toLowerCase())
        )
      );

    // Determine if medical attention needed (severity OR emergency symptoms)
    const needsMedicalAttention = input.severity === 'severe' || hasEmergencySymptoms;
    
    // Build appropriate red flags for fallback
    const fallbackRedFlags = [
      "Unable to complete symptom analysis"
    ];
    
    if (hasEmergencySymptoms || input.severity === 'severe') {
      fallbackRedFlags.unshift(
        "Given the nature of your symptoms, seek medical evaluation promptly"
      );
    } else {
      fallbackRedFlags.push(
        "If symptoms are severe or concerning, seek medical attention immediately"
      );
    }
    
    // Fallback response for API errors
    return {
      categories: [
        {
          name: "Other",
          confidence: 0.5,
          description: "Unable to analyze symptoms at this time. Please consult a healthcare professional for proper evaluation."
        }
      ],
      redFlags: fallbackRedFlags,
      selfCareRecommendations: [
        "Monitor your symptoms closely",
        "Rest and stay hydrated",
        "Consult a healthcare professional for proper evaluation",
        "Seek immediate care if symptoms worsen"
      ],
      seekMedicalAttention: needsMedicalAttention
    };
  }
}