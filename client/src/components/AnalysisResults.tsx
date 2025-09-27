import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  AlertTriangle, 
  Heart, 
  ArrowLeft, 
  Calendar, 
  Phone,
  Lightbulb,
  Shield
} from "lucide-react";
import { AnalysisResult } from "@shared/schema";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

interface AnalysisResultsProps {
  symptoms: string[];
  duration: string;
  severity: string;
  additionalSymptoms: string[];
  analysis: AnalysisResult;
  onBack: () => void;
  onNewAnalysis: () => void;
  onViewHistory: () => void;
  onConnectDoctor: () => void;
}

export default function AnalysisResults({ 
  symptoms, 
  duration, 
  severity, 
  additionalSymptoms,
  analysis,
  onBack, 
  onNewAnalysis,
  onViewHistory,
  onConnectDoctor
}: AnalysisResultsProps) {
  const { t } = useLanguage();
  const topCategory = analysis.categories[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onBack}
              data-testid="button-back"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-xl font-semibold">{t('analysisResults')}</h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Emergency Warning (if applicable) */}
          {analysis.seekMedicalAttention && (
            <Card className="border-destructive bg-destructive/5">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-6 w-6 text-destructive mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-destructive mb-2">
                      Seek Medical Attention
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Based on your symptoms, we recommend consulting with a healthcare professional promptly.
                    </p>
                    <Button 
                      onClick={onConnectDoctor}
                      variant="destructive"
                      data-testid="button-emergency-connect"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Connect with a Doctor
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Red Flag Warnings */}
          {analysis.redFlags.length > 0 && (
            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-destructive">
                  <AlertTriangle className="h-5 w-5" />
                  Important Warnings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysis.redFlags.map((flag, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <div className="w-1 h-1 rounded-full bg-destructive mt-2 flex-shrink-0" />
                      {flag}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Symptom Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Your Symptoms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Primary Symptoms:</h4>
                <div className="flex flex-wrap gap-2">
                  {symptoms.map((symptom) => (
                    <Badge key={symptom} variant="outline" data-testid={`badge-primary-${symptom.toLowerCase().replace(/\s+/g, '-')}`}>
                      {symptom}
                    </Badge>
                  ))}
                </div>
              </div>
              
              {additionalSymptoms.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Additional Symptoms:</h4>
                  <div className="flex flex-wrap gap-2">
                    {additionalSymptoms.map((symptom) => (
                      <Badge key={symptom} variant="secondary" data-testid={`badge-additional-${symptom.toLowerCase().replace(/\s+/g, '-')}`}>
                        {symptom}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-medium" data-testid="text-duration">{duration}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Severity</p>
                  <p className="font-medium capitalize" data-testid="text-severity">{severity}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Analysis Results */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                Possible Conditions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {analysis.categories.map((category, index) => (
                <div key={index} className={`p-4 rounded-lg border ${
                  index === 0 ? 'bg-primary/5 border-primary/20' : 'bg-muted/50'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium" data-testid={`text-category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      {category.name}
                      {index === 0 && (
                        <Badge variant="secondary" className="ml-2">Most Likely</Badge>
                      )}
                    </h4>
                    <span className="text-sm text-muted-foreground">{Math.round(category.confidence * 100)}%</span>
                  </div>
                  <Progress value={category.confidence * 100} className="mb-3" />
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Self-Care Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Self-Care Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {analysis.selfCareRecommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-sm">{recommendation}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button 
              onClick={onConnectDoctor}
              variant="outline"
              className="justify-start"
              data-testid="button-connect-doctor"
            >
              <Phone className="h-4 w-4 mr-2" />
              Connect with a Doctor
            </Button>
            <Button 
              onClick={onViewHistory}
              variant="outline"
              className="justify-start"
              data-testid="button-view-history"
            >
              <Calendar className="h-4 w-4 mr-2" />
              View History
            </Button>
          </div>

          <div className="flex justify-center">
            <Button 
              onClick={onNewAnalysis}
              size="lg"
              data-testid="button-new-analysis"
            >
              New Symptom Check
            </Button>
          </div>

          {/* Footer Disclaimer */}
          <Card className="border-muted/50 bg-muted/20">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Shield className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  This analysis is for informational purposes only and should not be considered medical advice. 
                  Always consult with qualified healthcare professionals for proper diagnosis and treatment.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}