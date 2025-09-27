import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Brain, Heart, Shield } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface LoadingStateProps {
  message?: string;
  progress?: number;
}

export default function LoadingState({ 
  message, 
  progress = 50 
}: LoadingStateProps) {
  const { t } = useLanguage();
  const displayMessage = message || t('analyzingSymptoms');
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-8 text-center space-y-6">
          {/* Animated Icon */}
          <div className="relative">
            <div className="w-16 h-16 mx-auto mb-4 relative">
              <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping" />
              <div className="relative w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <Brain className="h-8 w-8 text-primary animate-pulse" />
              </div>
            </div>
          </div>

          {/* Loading Message */}
          <div className="space-y-3">
            <h3 className="text-lg font-medium" data-testid="text-loading-message">
              {displayMessage}
            </h3>
            <p className="text-sm text-muted-foreground">
              {t('aiReviewText')}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <Progress value={progress} className="w-full" data-testid="progress-analysis" />
            <p className="text-xs text-muted-foreground">
              {progress}% {t('complete')}
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t">
            <div className="text-center space-y-1">
              <Heart className="h-4 w-4 text-primary mx-auto" />
              <p className="text-xs text-muted-foreground">{t('accurate')}</p>
            </div>
            <div className="text-center space-y-1">
              <Shield className="h-4 w-4 text-primary mx-auto" />
              <p className="text-xs text-muted-foreground">{t('secure')}</p>
            </div>
            <div className="text-center space-y-1">
              <Brain className="h-4 w-4 text-primary mx-auto" />
              <p className="text-xs text-muted-foreground">{t('aiPowered')}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}