import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Clock, Activity, Trash2 } from "lucide-react";
import { format } from "date-fns";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

interface HistoryEntry {
  id: string;
  symptoms: string[];
  duration: string;
  severity: string;
  additionalSymptoms: string[];
  topCategory: string;
  confidence: number;
  createdAt: Date;
}

interface HistoryPageProps {
  onBack: () => void;
  onViewEntry: (entry: HistoryEntry) => void;
}

export default function HistoryPage({ onBack, onViewEntry }: HistoryPageProps) {
  const { t } = useLanguage();
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // Load history from localStorage on component mount
  useEffect(() => {
    // todo: remove mock functionality
    const mockHistory: HistoryEntry[] = [
      {
        id: '1',
        symptoms: ['Fever', 'Headache', 'Cough'],
        duration: '3-7 days',
        severity: 'moderate',
        additionalSymptoms: ['Loss of taste or smell'],
        topCategory: 'Common Cold',
        confidence: 75,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
      },
      {
        id: '2',
        symptoms: ['Stomach pain', 'Nausea', 'Diarrhea'],
        duration: '1-2 days',
        severity: 'mild',
        additionalSymptoms: ['Loss of appetite'],
        topCategory: 'Digestive Issues',
        confidence: 85,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 1 week ago
      },
      {
        id: '3',
        symptoms: ['Headache', 'Dizziness'],
        duration: 'Less than 1 day',
        severity: 'severe',
        additionalSymptoms: ['Vision changes'],
        topCategory: 'Migraine',
        confidence: 70,
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) // 2 weeks ago
      }
    ];
    setHistory(mockHistory);
  }, []);

  const deleteEntry = (id: string) => {
    setHistory(prev => prev.filter(entry => entry.id !== id));
    console.log('Delete entry:', id);
  };

  const clearAllHistory = () => {
    setHistory([]);
    console.log('Clear all history');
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
            <h1 className="text-xl font-semibold">{t('symptomHistory')}</h1>
          </div>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <Button 
                variant="outline" 
                size="sm"
                onClick={clearAllHistory}
                data-testid="button-clear-all"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                {t('clearAll')}
              </Button>
            )}
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {history.length === 0 ? (
            /* Empty State */
            <Card>
              <CardContent className="p-12 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No History Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Your previous symptom checks will appear here for easy reference.
                </p>
                <Button onClick={onBack} data-testid="button-start-first-check">
                  Start Your First Check
                </Button>
              </CardContent>
            </Card>
          ) : (
            /* History List */
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium">
                  Previous Checks ({history.length})
                </h2>
              </div>

              {history.map((entry) => (
                <Card key={entry.id} className="hover-elevate cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-medium" data-testid={`text-category-${entry.id}`}>
                            {entry.topCategory}
                          </h3>
                          <Badge variant="secondary" data-testid={`badge-confidence-${entry.id}`}>
                            {entry.confidence}% match
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {format(entry.createdAt, 'MMM d, yyyy')}
                          </div>
                          <div className="flex items-center gap-1">
                            <Activity className="h-3 w-3" />
                            {entry.severity}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Symptoms:</p>
                            <div className="flex flex-wrap gap-1">
                              {entry.symptoms.slice(0, 3).map((symptom) => (
                                <Badge key={symptom} variant="outline" className="text-xs">
                                  {symptom}
                                </Badge>
                              ))}
                              {entry.symptoms.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{entry.symptoms.length - 3} more
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewEntry(entry);
                          }}
                          data-testid={`button-view-${entry.id}`}
                        >
                          View Details
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteEntry(entry.id);
                          }}
                          className="text-muted-foreground hover:text-destructive"
                          data-testid={`button-delete-${entry.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}