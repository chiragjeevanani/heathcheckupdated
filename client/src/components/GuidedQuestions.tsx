import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Activity, Plus } from "lucide-react";
import { DurationOption, SeverityLevel } from "@shared/schema";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

interface GuidedQuestionsProps {
  symptoms: string[];
  onBack: () => void;
  onSubmit: (data: {
    duration: DurationOption;
    severity: SeverityLevel;
    additionalSymptoms: string[];
  }) => void;
}

const durationOptions: DurationOption[] = [
  "Less than 1 day",
  "1-2 days",
  "3-7 days",
  "1-2 weeks",
  "More than 2 weeks"
];

const severityLevels: SeverityLevel[] = ["mild", "moderate", "severe"];

const additionalSymptomOptions = [
  "Loss of taste or smell",
  "Difficulty sleeping",
  "Anxiety or stress",
  "Sweating",
  "Rapid heartbeat",
  "Skin rash",
  "Joint pain",
  "Muscle weakness",
  "Confusion",
  "Vision changes"
];

export default function GuidedQuestions({ symptoms, onBack, onSubmit }: GuidedQuestionsProps) {
  const { t } = useLanguage();
  const [duration, setDuration] = useState<DurationOption>("Less than 1 day");
  const [severity, setSeverity] = useState<SeverityLevel>("mild");
  const [additionalSymptoms, setAdditionalSymptoms] = useState<string[]>([]);

  const toggleAdditionalSymptom = (symptom: string) => {
    setAdditionalSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const canSubmit = duration && severity;

  const handleSubmit = () => {
    if (canSubmit) {
      onSubmit({
        duration: duration as DurationOption,
        severity: severity as SeverityLevel,
        additionalSymptoms
      });
    }
  };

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
            <h1 className="text-xl font-semibold">{t('additionalInfo')}</h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Selected Symptoms Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Plus className="h-5 w-5" />
                {t('yourSymptoms')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {symptoms.map((symptom) => (
                  <Badge 
                    key={symptom} 
                    variant="outline"
                    data-testid={`badge-symptom-${symptom.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {symptom}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Duration Question */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5" />
                {t('howLong')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup 
                value={duration} 
                onValueChange={(value) => setDuration(value as DurationOption)}
                className="space-y-3"
              >
                {durationOptions.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <RadioGroupItem 
                      value={option} 
                      id={`duration-${option}`}
                      data-testid={`radio-duration-${option.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <Label htmlFor={`duration-${option}`} className="font-normal">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Severity Question */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="h-5 w-5" />
                {t('severity')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup 
                value={severity} 
                onValueChange={(value) => setSeverity(value as SeverityLevel)}
                className="space-y-3"
              >
                {severityLevels.map((level) => (
                  <div key={level} className="flex items-center space-x-2">
                    <RadioGroupItem 
                      value={level} 
                      id={`severity-${level}`}
                      data-testid={`radio-severity-${level}`}
                    />
                    <Label htmlFor={`severity-${level}`} className="font-normal capitalize">
                      {level}
                      <span className="text-muted-foreground ml-2">
                        {level === 'mild' && '(Manageable, not interfering with daily activities)'}
                        {level === 'moderate' && '(Noticeable, some impact on daily activities)'}
                        {level === 'severe' && '(Significantly affecting daily activities)'}
                      </span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Additional Symptoms */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {t('additionalSymptoms')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {additionalSymptomOptions.map((symptom) => (
                  <div key={symptom} className="flex items-center space-x-2">
                    <Checkbox
                      id={`additional-${symptom}`}
                      checked={additionalSymptoms.includes(symptom)}
                      onCheckedChange={() => toggleAdditionalSymptom(symptom)}
                      data-testid={`checkbox-${symptom.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <Label htmlFor={`additional-${symptom}`} className="font-normal">
                      {symptom}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end">
            <Button 
              onClick={handleSubmit}
              disabled={!canSubmit}
              size="lg"
              data-testid="button-analyze"
            >
              {t('analyzeSymptoms')}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}