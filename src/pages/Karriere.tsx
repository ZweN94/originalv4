import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import JobListings from "@/components/JobListings";
import { Button } from "@/components/ui/button";
import { FileText, MessageSquare, Users, Building2, CheckCircle, Clock, Shield, Eye, Mail, Sparkles, Heart, Rocket, ArrowRight } from "lucide-react";
const processSteps = [
  {
    icon: FileText,
    title: "Bewerbung einreichen",
    description: "Reiche deine Bewerbung ganz einfach per E-Mail ein – ohne Anschreiben. Wir benötigen lediglich deinen Lebenslauf.",
    detail: "Innerhalb von 2–4 Tagen erhältst du mögliche Termine für ein erstes Gespräch.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: MessageSquare,
    title: "Lockerer Austausch",
    description: "In einem entspannten 30-minütigen Gespräch lernen wir uns kennen und schauen, ob es passt.",
    detail: "Du kannst uns alle Fragen stellen, die dir auf dem Herzen liegen.",
    color: "from-violet-500 to-purple-500"
  },
  {
    icon: Users,
    title: "Fachgespräch",
    description: "60–90 Minuten mit dem Fachteam: Wir besprechen deine Erfahrungen und geben dir Einblicke ins Projekt.",
    detail: "Ziel: Herausfinden, ob wir perfekt zusammenpassen.",
    color: "from-amber-500 to-orange-500"
  },
  {
    icon: Building2,
    title: "Persönliches Kennenlernen",
    description: "Ein Treffen vor Ort – lerne das Team und die Arbeitsumgebung live kennen.",
    detail: "Die perfekte Gelegenheit für ein vollständiges Bild.",
    color: "from-emerald-500 to-teal-500"
  },
  {
    icon: CheckCircle,
    title: "Schnelle Entscheidung",
    description: "Innerhalb von 5 Tagen erhältst du eine verbindliche Zu- oder Absage.",
    detail: "Mit konstruktivem Feedback – egal wie die Entscheidung ausfällt.",
    color: "from-rose-500 to-pink-500"
  }
];

const benefits = [
  {
    icon: Rocket,
    title: "Effizient",
    description: "Wir respektieren deine Zeit und sorgen für schnelle Entscheidungen.",
    emoji: "🚀"
  },
  {
    icon: Heart,
    title: "Fair",
    description: "Keine unnötigen Hürden – wir setzen auf Klarheit und direkte Kommunikation.",
    emoji: "💙"
  },
  {
    icon: Eye,
    title: "Transparent",
    description: "Du weißt zu jeder Zeit, wo du stehst und was der nächste Schritt ist.",
    emoji: "✨"
  }
];

const perks = [
  { emoji: "🌱", text: "Aktiv zur Energiewende beitragen" },
  { emoji: "📈", text: "Spannende Projekte mit Wachstumspotenzial" },
];

const Karriere = () => {
  const location = useLocation();

  useEffect(() => {
    // Check if there's a hash in the URL
    if (location.hash) {
      // Small delay to ensure the page has rendered
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section - Karriere: Enhanced with vibrant gradients */}
        <section className="relative pt-32 md:pt-40 pb-16 md:pb-32 overflow-hidden bg-gradient-to-br from-[#0a1628] via-[#1a365d] to-[#0f2847]">
          {/* Animated geometric patterns */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-10 left-[10%] w-32 md:w-64 h-32 md:h-64 border border-amber-400/25 rounded-full animate-pulse" />
              <div className="absolute top-20 right-[15%] w-48 md:w-80 h-48 md:h-80 border border-amber-400/15 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
              <div className="absolute bottom-10 left-[20%] w-40 md:w-72 h-40 md:h-72 border border-cyan-400/20 rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
            </div>
            {/* Enhanced Gradient overlays */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(251,191,36,0.12)_0%,_transparent_50%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(6,182,212,0.10)_0%,_transparent_50%)] pointer-events-none" />
          </div>
          
          {/* Top Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
          
          
          <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
            <ScrollReveal>
              <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium mb-6 md:mb-8 border border-amber-400/30">
                  <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  Werde Teil unseres Teams
                </div>
                
                <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
                  Gestalte die{" "}
                  <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent">Energiewende</span>{" "}
                  mit uns
                </h1>
                
                <div className="text-base md:text-lg text-white/70 max-w-3xl mx-auto mb-6 md:mb-8 leading-relaxed space-y-3 md:space-y-4">
                  <p>
                    Bei Jahn Projektpartner bieten wir Ihnen die Möglichkeit, in innovativen Projekten der Energiewende mitzuwirken.
                  </p>
                  <p className="hidden md:block">
                    Egal, ob in der Energieerzeugung durch Wind- und Solarparks, der Energieverteilung mit Erd- und Freileitungen oder in der Energiespeicherung mithilfe von Großbatteriespeicheranlagen – bei uns finden Sie abwechslungsreiche Herausforderungen.
                  </p>
                  <p className="font-medium text-white">
                    Werden Sie Teil eines dynamischen Teams und tragen Sie aktiv zur erfolgreichen Umsetzung der Energiewende bei.
                  </p>
                </div>

                {/* Perks Pills */}
                <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-10">
                  {perks.map((perk, index) => (
                    <div 
                      key={index}
                      className="bg-white/5 border border-white/10 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm flex items-center gap-1.5 md:gap-2 hover:border-amber-400/30 transition-colors"
                    >
                      <span>{perk.emoji}</span>
                      <span className="text-white/80">{perk.text}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Card */}
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-2xl max-w-xl mx-auto">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 shadow-lg shadow-amber-400/25">
                    <Mail className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">
                    Jetzt bewerben!
                  </h2>
                  <p className="text-sm md:text-base text-white/70 mb-4 md:mb-6">
                    Sende uns deinen Lebenslauf – initiativ oder auf eine ausgeschriebene Stelle.
                  </p>
                  <Button size="default" className="group text-sm md:text-base w-full md:w-auto bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-[#0a2540] font-semibold" asChild>
                    <a href="mailto:bewerbung@jahn-projektpartner.de">
                      <span className="hidden sm:inline">bewerbung@jahn-projektpartner.de</span>
                      <span className="sm:hidden">E-Mail senden</span>
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
          
          {/* Golden accent line at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(to right, transparent, #d4af37, #f4d03f, #d4af37, transparent)' }} />
        </section>

        {/* Why Different Section */}
        <section className="py-12 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 lg:px-12">
            <ScrollReveal>
              <div className="text-center mb-8 md:mb-16">
                <span className="text-xs md:text-sm font-medium text-accent tracking-widest uppercase mb-2 md:mb-4 block">
                  Unser Versprechen
                </span>
                <h2 className="font-display text-2xl md:text-4xl font-semibold text-foreground">
                  Warum Bewerber uns lieben
                </h2>
              </div>
            </ScrollReveal>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
              {benefits.map((benefit, index) => (
                <ScrollReveal key={benefit.title} delay={index * 0.15}>
                  <div className="text-center p-5 md:p-8 bg-card border border-border rounded-xl md:rounded-2xl hover:shadow-xl hover:border-primary/30 transition-all duration-300 group">
                    <div className="text-4xl md:text-5xl mb-3 md:mb-6">{benefit.emoji}</div>
                    <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2 md:mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Bewerbungsprozess Section */}
        <section className="py-12 md:py-28">
          <div className="container mx-auto px-4 md:px-6 lg:px-12">
            <ScrollReveal>
              <div className="text-center mb-8 md:mb-16">
                <span className="text-xs md:text-sm font-medium text-accent tracking-widest uppercase mb-2 md:mb-4 block">
                  Schritt für Schritt
                </span>
                <h2 className="font-display text-2xl md:text-4xl font-semibold text-foreground mb-3 md:mb-4">
                  Dein Weg zu uns
                </h2>
                <p className="text-sm md:text-lg text-muted-foreground max-w-2xl mx-auto">
                  Kein endloses Warten, keine unnötigen Hürden – 
                  so einfach geht's bei uns.
                </p>
              </div>
            </ScrollReveal>

            {/* Process Timeline */}
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                {/* Vertical Line - hidden on mobile */}
                <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20 hidden md:block" />
                
                <div className="space-y-4 md:space-y-6">
                  {processSteps.map((step, index) => (
                    <ScrollReveal key={step.title} delay={index * 0.1}>
                      <div className="relative flex gap-3 md:gap-6 group">
                        {/* Step Number Circle */}
                        <div className="relative z-10 flex-shrink-0">
                          <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            <step.icon className="w-5 h-5 md:w-7 md:h-7 text-white" />
                          </div>
                        </div>
                        
                        {/* Content Card */}
                        <div className="flex-1 bg-card border border-border rounded-xl md:rounded-2xl p-4 md:p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                          <div className="flex items-center gap-2 md:gap-3 mb-1.5 md:mb-2">
                            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 md:px-2.5 md:py-1 rounded-full">
                              {index + 1}
                            </span>
                            <h3 className="text-base md:text-lg font-semibold text-foreground">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-sm md:text-base text-muted-foreground mb-1.5 md:mb-2">
                            {step.description}
                          </p>
                          <p className="text-xs md:text-sm text-muted-foreground/70">
                            💡 {step.detail}
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stellenangebote Section */}
        <section id="stellenangebote" className="py-12 md:py-28 scroll-mt-24 relative overflow-hidden" style={{ backgroundColor: '#133655' }}>
          <div className="absolute top-0 right-0 w-48 md:w-80 h-48 md:h-80 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 md:w-80 h-48 md:h-80 bg-white/5 rounded-full blur-3xl" />
          <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
            <ScrollReveal>
              <div className="text-center mb-8 md:mb-12">
                <span className="text-xs md:text-sm font-medium text-white/60 tracking-widest uppercase mb-2 md:mb-4 block">
                  Offene Stellen
                </span>
                <h2 className="font-display text-2xl md:text-4xl font-semibold text-white mb-3 md:mb-4">
                  Stellenangebote
                </h2>
                <p className="text-sm md:text-base text-white/80 max-w-2xl mx-auto">
                  Entdecken Sie unsere aktuellen Stellenangebote und werden Sie Teil unseres Teams.
                </p>
              </div>
            </ScrollReveal>
            <div className="max-w-4xl mx-auto">
              <JobListings />
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 md:py-28">
          <div className="container mx-auto px-4 md:px-6 lg:px-12">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="font-display text-2xl md:text-4xl font-semibold text-foreground mb-4 md:mb-6">
                  Bereit für den nächsten Schritt?
                </h2>
                <p className="text-sm md:text-lg text-muted-foreground mb-6 md:mb-8">
                  Wir freuen uns darauf, dich kennenzulernen. Sende uns einfach deinen Lebenslauf – 
                  wir melden uns innerhalb weniger Tage bei dir.
                </p>
                <Button size="lg" className="group text-base md:text-lg px-6 md:px-8 py-4 md:py-6 w-full sm:w-auto" asChild>
                  <a href="mailto:bewerbung@jahn-projektpartner.de">
                    <Mail className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                    Jetzt bewerben
                    <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Karriere;
