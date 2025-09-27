import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X, Search, ArrowLeft } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

interface SymptomInputProps {
  onBack: () => void;
  onNext: (symptoms: string[]) => void;
}

const commonSymptoms = [
  "Fever", "Headache", "Cough", "Fatigue", "Nausea", "Sore throat",
  "Runny nose", "Body aches", "Dizziness", "Shortness of breath",
  "Stomach pain", "Diarrhea", "Chills", "Loss of appetite", "Sneezing"
];

export default function SymptomInput({ onBack, onNext }: SymptomInputProps) {
  const { t } = useLanguage();
  const [searchInput, setSearchInput] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const filteredSymptoms = commonSymptoms.filter(symptom =>
    symptom.toLowerCase().includes(searchInput.toLowerCase()) &&
    !selectedSymptoms.includes(symptom)
  );

  const addSymptom = (symptom: string) => {
    if (!selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const removeSymptom = (symptom: string) => {
    setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
  };

  const addCustomSymptom = () => {
    if (searchInput.trim() && !selectedSymptoms.includes(searchInput.trim())) {
      addSymptom(searchInput.trim());
      setSearchInput("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addCustomSymptom();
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
            <h1 className="text-xl font-semibold">{t('describeSymptoms')}</h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Search Input */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t('searchSymptoms')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t('searchPlaceholder')}
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pl-10"
                  data-testid="input-symptom-search"
                />
              </div>
              
              {searchInput && (
                <Button 
                  onClick={addCustomSymptom} 
                  variant="outline" 
                  size="sm"
                  data-testid="button-add-custom"
                >
                  {t('addCustom')} "{searchInput}"
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Selected Symptoms */}
          {selectedSymptoms.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{t('selectedSymptoms')} ({selectedSymptoms.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map((symptom) => (
                    <Badge 
                      key={symptom} 
                      variant="secondary"
                      className="px-3 py-1 flex items-center gap-2"
                      data-testid={`badge-selected-${symptom.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {symptom}
                      <button
                        onClick={() => removeSymptom(symptom)}
                        className="hover:bg-destructive/10 rounded-full p-0.5"
                        data-testid={`button-remove-${symptom.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Common Symptoms */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t('commonSymptoms')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {filteredSymptoms.map((symptom) => (
                  <Button
                    key={symptom}
                    variant="outline"
                    size="sm"
                    onClick={() => addSymptom(symptom)}
                    className="hover-elevate"
                    data-testid={`button-add-${symptom.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {symptom}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Continue Button */}
          <div className="flex justify-end">
            <Button 
              onClick={() => onNext(selectedSymptoms)}
              disabled={selectedSymptoms.length === 0}
              size="lg"
              data-testid="button-continue"
            >
              {t('nextButton')} ({selectedSymptoms.length} symptom{selectedSymptoms.length !== 1 ? 's' : ''})
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}