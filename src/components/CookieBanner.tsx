import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Cookie, Settings } from "lucide-react";
import { Link } from "react-router-dom";

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const COOKIE_CONSENT_KEY = "cookie-consent";
const COOKIE_PREFERENCES_KEY = "cookie-preferences";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true, // Always true, can't be disabled
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      // Small delay to prevent flash on page load
      const timer = setTimeout(() => setIsVisible(true), 500);
      return () => clearTimeout(timer);
    }

    // Listen for the custom event to reopen cookie settings
    const handleOpenSettings = () => {
      setIsVisible(true);
      setShowSettings(true);
    };

    window.addEventListener("open-cookie-settings", handleOpenSettings);
    return () => window.removeEventListener("open-cookie-settings", handleOpenSettings);
  }, []);

  const saveConsent = (prefs: CookiePreferences) => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "true");
    localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(prefs));
    setIsVisible(false);
    
    // Here you would typically initialize analytics/marketing scripts based on preferences
    if (prefs.analytics) {
      console.log("Analytics cookies enabled");
      // Initialize analytics (e.g., Google Analytics)
    }
    if (prefs.marketing) {
      console.log("Marketing cookies enabled");
      // Initialize marketing tools
    }
  };

  const acceptAll = () => {
    const allAccepted = { necessary: true, analytics: true, marketing: true };
    setPreferences(allAccepted);
    saveConsent(allAccepted);
  };

  const acceptNecessaryOnly = () => {
    const necessaryOnly = { necessary: true, analytics: false, marketing: false };
    setPreferences(necessaryOnly);
    saveConsent(necessaryOnly);
  };

  const saveCustomPreferences = () => {
    saveConsent(preferences);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 pointer-events-none">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm pointer-events-auto"
        onClick={() => {}} // Prevent clicks from closing
      />
      
      {/* Banner */}
      <div className="relative w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl pointer-events-auto animate-in slide-in-from-bottom-4 duration-500">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Cookie className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-grow">
              <h3 className="text-lg font-semibold text-foreground mb-1">
                Cookie-Einstellungen
              </h3>
              <p className="text-sm text-muted-foreground">
                Wir verwenden Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten. 
                Weitere Informationen finden Sie in unserer{" "}
                <Link to="/datenschutz" className="text-primary hover:underline">
                  Datenschutzerklärung
                </Link>.
              </p>
            </div>
          </div>

          {/* Settings Panel */}
          {showSettings && (
            <div className="mb-6 space-y-4 p-4 bg-muted/50 rounded-xl border border-border">
              {/* Necessary Cookies */}
              <div className="flex items-center justify-between">
                <div className="flex-grow pr-4">
                  <p className="font-medium text-foreground text-sm">Notwendige Cookies</p>
                  <p className="text-xs text-muted-foreground">
                    Diese Cookies sind für die Grundfunktionen der Website erforderlich.
                  </p>
                </div>
                <Switch 
                  checked={true} 
                  disabled 
                  className="data-[state=checked]:bg-primary"
                />
              </div>

              {/* Analytics Cookies */}
              <div className="flex items-center justify-between">
                <div className="flex-grow pr-4">
                  <p className="font-medium text-foreground text-sm">Analyse-Cookies</p>
                  <p className="text-xs text-muted-foreground">
                    Helfen uns zu verstehen, wie Besucher unsere Website nutzen.
                  </p>
                </div>
                <Switch 
                  checked={preferences.analytics}
                  onCheckedChange={(checked) => setPreferences(prev => ({ ...prev, analytics: checked }))}
                  className="data-[state=checked]:bg-primary"
                />
              </div>

              {/* Marketing Cookies */}
              <div className="flex items-center justify-between">
                <div className="flex-grow pr-4">
                  <p className="font-medium text-foreground text-sm">Marketing-Cookies</p>
                  <p className="text-xs text-muted-foreground">
                    Werden verwendet, um Werbung relevanter zu gestalten.
                  </p>
                </div>
                <Switch 
                  checked={preferences.marketing}
                  onCheckedChange={(checked) => setPreferences(prev => ({ ...prev, marketing: checked }))}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
            </div>
          )}

          {/* Actions - GDPR compliant with equal prominence for reject button */}
          <div className="flex flex-col gap-3">
            {/* Primary action buttons - equal visual weight for GDPR compliance */}
            <div className="flex flex-col sm:flex-row gap-3">
              {showSettings ? (
                <>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowSettings(false)}
                    className="flex-1"
                  >
                    Zurück
                  </Button>
                  <Button 
                    onClick={saveCustomPreferences} 
                    className="flex-1"
                  >
                    Auswahl speichern
                  </Button>
                </>
              ) : (
                <>
                  {/* Reject button - same visual prominence as accept (GDPR requirement) */}
                  <Button 
                    variant="outline"
                    onClick={acceptNecessaryOnly}
                    className="flex-1 border-2 hover:bg-muted"
                  >
                    Ablehnen
                  </Button>
                  <Button 
                    onClick={acceptAll}
                    className="flex-1"
                  >
                    Alle akzeptieren
                  </Button>
                </>
              )}
            </div>
            
            {/* Settings toggle - secondary action */}
            {!showSettings && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSettings(true)}
                className="flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <Settings className="w-4 h-4" />
                Einstellungen anpassen
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
