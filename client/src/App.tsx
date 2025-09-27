import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { AnalysisResult, DurationOption, SeverityLevel } from "@shared/schema";

// Import our components
import LandingPage from "@/components/LandingPage";
import SymptomInput from "@/components/SymptomInput";
import GuidedQuestions from "@/components/GuidedQuestions";
import AnalysisResults from "@/components/AnalysisResults";
import HistoryPage from "@/components/HistoryPage";
import LoadingState from "@/components/LoadingState";
import NotFound from "@/pages/not-found";

type AppState = 
  | { step: 'landing' }
  | { step: 'symptom-input' }
  | { step: 'guided-questions'; symptoms: string[] }
  | { step: 'analyzing'; symptoms: string[]; duration: DurationOption; severity: SeverityLevel; additionalSymptoms: string[] }
  | { step: 'results'; symptoms: string[]; duration: DurationOption; severity: SeverityLevel; additionalSymptoms: string[]; analysis: AnalysisResult }
  | { step: 'history' };

function Router() {
  const [appState, setAppState] = useState<AppState>({ step: 'landing' });

  // Navigation handlers
  const goToLanding = () => setAppState({ step: 'landing' });
  const goToSymptomInput = () => setAppState({ step: 'symptom-input' });
  const goToGuidedQuestions = (symptoms: string[]) => setAppState({ step: 'guided-questions', symptoms });
  const goToAnalyzing = async (symptoms: string[], duration: DurationOption, severity: SeverityLevel, additionalSymptoms: string[]) => {
    setAppState({ step: 'analyzing', symptoms, duration, severity, additionalSymptoms });
    
    try {
      // Call real AI analysis API
      const response = await fetch('/api/analyze-symptoms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          symptoms,
          duration,
          severity,
          additionalSymptoms
        })
      });
      
      if (!response.ok) {
        throw new Error(`Analysis failed: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      setAppState({ 
        step: 'results', 
        symptoms, 
        duration, 
        severity, 
        additionalSymptoms, 
        analysis: data.analysis 
      });
      
    } catch (error) {
      console.error('Error analyzing symptoms:', error);
      
      // Fallback to error state or basic recommendations
      const fallbackAnalysis: AnalysisResult = {
        categories: [
          {
            name: 'Other',
            confidence: 0.5,
            description: 'Unable to complete analysis at this time. Please consult a healthcare professional for proper evaluation.'
          }
        ],
        redFlags: [
          'Analysis service temporarily unavailable',
          'If symptoms are severe or concerning, seek medical attention promptly'
        ],
        selfCareRecommendations: [
          'Monitor your symptoms closely',
          'Rest and stay hydrated',
          'Consult a healthcare professional for proper evaluation',
          'Seek immediate care if symptoms worsen'
        ],
        seekMedicalAttention: severity === 'severe'
      };
      
      setAppState({ 
        step: 'results', 
        symptoms, 
        duration, 
        severity, 
        additionalSymptoms, 
        analysis: fallbackAnalysis 
      });
    }
  };
  
  const goToResults = (symptoms: string[], duration: DurationOption, severity: SeverityLevel, additionalSymptoms: string[], analysis: AnalysisResult) => 
    setAppState({ step: 'results', symptoms, duration, severity, additionalSymptoms, analysis });
  const goToHistory = () => setAppState({ step: 'history' });

  // Handle back navigation
  const handleBack = () => {
    switch (appState.step) {
      case 'symptom-input':
        goToLanding();
        break;
      case 'guided-questions':
        goToSymptomInput();
        break;
      case 'results':
        if ('symptoms' in appState) {
          goToGuidedQuestions(appState.symptoms);
        }
        break;
      case 'history':
        goToLanding();
        break;
      default:
        goToLanding();
    }
  };

  // Handle connect with doctor (placeholder)
  const handleConnectDoctor = () => {
    console.log('Connect with doctor clicked - placeholder for telemedicine integration');
    // In a real app, this would integrate with a telemedicine provider
  };

  // Handle view history entry
  const handleViewHistoryEntry = (entry: any) => {
    console.log('View history entry:', entry);
    // In a real app, this would show the detailed history entry
  };

  return (
    <Switch>
      <Route path="/">
        {appState.step === 'landing' && (
          <LandingPage onEnterSymptoms={goToSymptomInput} />
        )}
        
        {appState.step === 'symptom-input' && (
          <SymptomInput 
            onBack={handleBack}
            onNext={goToGuidedQuestions}
          />
        )}
        
        {appState.step === 'guided-questions' && 'symptoms' in appState && (
          <GuidedQuestions 
            symptoms={appState.symptoms}
            onBack={handleBack}
            onSubmit={({ duration, severity, additionalSymptoms }) => 
              goToAnalyzing(appState.symptoms, duration, severity, additionalSymptoms)
            }
          />
        )}
        
        {appState.step === 'analyzing' && 'symptoms' in appState && (
          <LoadingState 
            message="Analyzing your symptoms..." 
            progress={67}
          />
        )}
        
        {appState.step === 'results' && 'analysis' in appState && (
          <AnalysisResults 
            symptoms={appState.symptoms}
            duration={appState.duration}
            severity={appState.severity}
            additionalSymptoms={appState.additionalSymptoms}
            analysis={appState.analysis}
            onBack={handleBack}
            onNewAnalysis={goToLanding}
            onViewHistory={goToHistory}
            onConnectDoctor={handleConnectDoctor}
          />
        )}
        
        {appState.step === 'history' && (
          <HistoryPage 
            onBack={handleBack}
            onViewEntry={handleViewHistoryEntry}
          />
        )}
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <LanguageProvider defaultLanguage="en">
          <TooltipProvider>
            <Router />
            <Toaster />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}