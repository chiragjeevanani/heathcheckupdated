import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Heart, Shield } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

interface LandingPageProps {
  onEnterSymptoms: () => void;
}

export default function LandingPage({ onEnterSymptoms }: LandingPageProps) {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold">{t('appName')}</h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 py-12">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Welcome Section */}
          <div className="space-y-4 animate-slide-up">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 hover-lift animate-pulse-glow">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-semibold text-foreground animate-slide-down">
              {t('welcome')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto animate-slide-up">
              {t('landingSubtitle')}
            </p>
          </div>

          {/* CTA Button */}
          <div className="space-y-6 animate-bounce-in">
            <Button 
              onClick={onEnterSymptoms}
              size="lg"
              className="px-8 py-6 text-lg btn-modern hover-glow hover-lift"
              data-testid="button-enter-symptoms"
            >
              {t('enterSymptoms')}
            </Button>
          </div>

          {/* Medical Disclaimer */}
          <Card className="border-destructive/20 bg-destructive/5 hover-lift animate-scale-in">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <h3 className="font-medium text-destructive mb-2">{t('medicalDisclaimer')}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t('disclaimerText')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            <div className="text-center space-y-2 hover-lift animate-slide-up" style={{animationDelay: '0.1s'}}>
              <Shield className="h-8 w-8 text-primary mx-auto" />
              <h3 className="font-medium">{t('securePrivate')}</h3>
              <p className="text-sm text-muted-foreground">
                {t('securePrivateDesc')}
              </p>
            </div>
            <div className="text-center space-y-2 hover-lift animate-slide-up" style={{animationDelay: '0.2s'}}>
              <Heart className="h-8 w-8 text-primary mx-auto" />
              <h3 className="font-medium">{t('aiPowered')}</h3>
              <p className="text-sm text-muted-foreground">
                {t('aiPoweredDesc')}
              </p>
            </div>
            <div className="text-center space-y-2 hover-lift animate-slide-up" style={{animationDelay: '0.3s'}}>
              <AlertTriangle className="h-8 w-8 text-primary mx-auto" />
              <h3 className="font-medium">{t('safetyFirst')}</h3>
              <p className="text-sm text-muted-foreground">
                {t('safetyFirstDesc')}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}