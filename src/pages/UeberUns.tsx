import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Target, Users, Lightbulb, Handshake, Heart, Sparkles, Zap, Quote } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import blueprintExpertise from "@/assets/blueprint-expertise.png";
import blueprintBridge from "@/assets/blueprint-bridge.png";
import blueprintTeam from "@/assets/blueprint-team.png";

import founderPortrait from "@/assets/founder-portrait.png";
const values = [{
  emoji: "💡",
  title: "Expertise",
  description: "Tiefes Fachwissen & jahrelange Praxis in der Energiebranche"
}, {
  emoji: "🤝",
  title: "Partnerschaft",
  description: "Wir bauen Brücken zwischen Talenten und Unternehmen"
}, {
  emoji: "🎯",
  title: "Präzision",
  description: "Maßgeschneiderte Lösungen für Ihren Erfolg"
}, {
  emoji: "🌱",
  title: "Nachhaltigkeit",
  description: "Aktiver Beitrag zur Energiewende"
}];
const UeberUns = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section - Über Uns: Warm & Persönlich */}
        <section className="relative pt-32 md:pt-40 pb-20 md:pb-32 overflow-hidden bg-gradient-to-br from-[#1a3a5c] via-[#133655] to-[#0d2840]">
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
          
          {/* Floating orbs */}
          <div className="absolute top-[10%] right-[5%] w-40 md:w-64 h-40 md:h-64 bg-gradient-to-br from-amber-400/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-[20%] left-[5%] w-32 md:w-48 h-32 md:h-48 bg-gradient-to-tr from-cyan-400/15 to-transparent rounded-full blur-3xl" />
          
          <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
            <ScrollReveal>
              <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium mb-6 md:mb-8 backdrop-blur-sm border border-white/10">
                  <Heart className="w-3.5 h-3.5 md:w-4 md:h-4 text-rose-300" />
                  Lernen Sie uns kennen
                </div>
                
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight px-2">
                  Ihr Partner für die{" "}
                  <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent">Energiewende</span>
                    <svg className="absolute -bottom-1 md:-bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                      <path d="M2 6C50 2 150 2 198 6" stroke="#d4af37" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </span>
                </h1>
                
                <p className="text-base md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-8 md:mb-10 px-2">
                  Wir verbinden erstklassige Talente mit zukunftsweisenden Projekten – 
                  für eine nachhaltige Energiezukunft.
                </p>
                
                {/* Trust indicators - Mobile optimized */}
                <div className="grid grid-cols-2 md:flex md:flex-wrap md:justify-center gap-4 md:gap-8 px-2">
                  <div className="text-center bg-white/5 rounded-xl p-3 md:p-0 md:bg-transparent">
                    <div className="text-2xl md:text-4xl font-bold text-amber-300">100+</div>
                    <div className="text-xs md:text-sm text-white/60">Interviews</div>
                  </div>
                  <div className="text-center bg-white/5 rounded-xl p-3 md:p-0 md:bg-transparent">
                    <div className="text-2xl md:text-4xl font-bold text-amber-300">20+</div>
                    <div className="text-xs md:text-sm text-white/60">Projekte</div>
                  </div>
                  <div className="text-center bg-white/5 rounded-xl p-3 md:p-0 md:bg-transparent">
                    <div className="text-2xl md:text-4xl font-bold text-amber-300">12</div>
                    <div className="text-xs md:text-sm text-white/60">Partner</div>
                  </div>
                  <div className="text-center bg-white/5 rounded-xl p-3 md:p-0 md:bg-transparent">
                    <div className="text-2xl md:text-4xl font-bold text-amber-300">85%</div>
                    <div className="text-xs md:text-sm text-white/60">Response-Rate</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
          
          {/* Golden accent line at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-1 z-10" style={{ background: 'linear-gradient(to right, transparent, #d4af37, #f4d03f, #d4af37, transparent)' }} />
        </section>

        {/* Founder Section */}
        <section className="py-12 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5 relative overflow-hidden">
          <div className="absolute top-10 left-10 w-32 md:w-64 h-32 md:h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-32 md:w-64 h-32 md:h-64 bg-accent/10 rounded-full blur-3xl" />
          
          <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl md:rounded-3xl p-6 md:p-12">
                  <div className="flex flex-col md:grid md:grid-cols-[200px,1fr] gap-6 md:gap-8 items-center">
                    <div className="flex justify-center">
                      <div className="relative">
                        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-primary/20 shadow-xl">
                          <img 
                            src={founderPortrait} 
                            alt="Gründer" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-10 h-10 md:w-12 md:h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                          <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center md:text-left">
                      <Quote className="w-8 h-8 md:w-10 md:h-10 text-primary/30 mb-3 md:mb-4 mx-auto md:mx-0" />
                      <p className="text-base md:text-xl text-muted-foreground leading-relaxed mb-4 md:mb-6 italic">
                        „Meine Leidenschaft gilt der Verbindung von Menschen und Möglichkeiten. 
                        Jede erfolgreiche Vermittlung ist ein Schritt in Richtung einer nachhaltigen Energiezukunft."
                      </p>
                      <div>
                        <h3 className="font-display text-xl md:text-2xl font-bold text-foreground">
                          Angelo Jahn
                        </h3>
                        <p className="text-primary font-medium mb-1 md:mb-2 text-sm md:text-base">
                          Gründer & Geschäftsführer
                        </p>
                        <p className="text-xs md:text-sm text-muted-foreground">
                          Personalvermittlung in der Energiebranche
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-12 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 lg:px-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 max-w-5xl mx-auto">
              {values.map((value, index) => <ScrollReveal key={value.title} delay={index * 0.1}>
                  <div className="bg-card border border-border rounded-xl md:rounded-2xl p-4 md:p-6 text-center hover:shadow-lg hover:border-primary/30 transition-all duration-300 h-full">
                    <div className="text-3xl md:text-4xl mb-2 md:mb-4">{value.emoji}</div>
                    <h3 className="font-semibold text-foreground mb-1 md:mb-2 text-sm md:text-base">{value.title}</h3>
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                </ScrollReveal>)}
            </div>
          </div>
        </section>

        {/* Main Content Section */}
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6 lg:px-12">
            <div className="max-w-5xl mx-auto space-y-6 md:space-y-12">
              
              {/* Expertise Block */}
              <ScrollReveal>
                <div className="bg-gradient-to-br from-card to-muted/30 border border-border rounded-2xl md:rounded-3xl p-5 md:p-10 hover:shadow-xl transition-shadow duration-300">
                  <div className="grid md:grid-cols-[1fr,180px] gap-4 md:gap-8 items-center">
                    <div>
                      <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-600 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full text-xs md:text-sm font-medium mb-3 md:mb-4">
                        <Lightbulb className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        Unsere Stärke
                      </div>
                      <h2 className="text-xl md:text-3xl font-bold text-foreground mb-3 md:mb-4">
                        Expertise aus erster Hand
                      </h2>
                      <p className="text-muted-foreground text-sm md:text-lg leading-relaxed">
                        Unser Team vereint tiefes Fachwissen mit praxisnaher Erfahrung in der Energiebranche. 
                        Wir kennen die Herausforderungen aus erster Hand – und wissen genau, welche Talente 
                        Ihr Unternehmen braucht, um erfolgreich zu sein.
                      </p>
                    </div>
                    <div className="hidden md:block">
                      <img src={blueprintExpertise} alt="Expertise Illustration" className="w-full h-auto rounded-2xl" />
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Bridge Block */}
              <ScrollReveal delay={0.1}>
                <div className="bg-gradient-to-bl from-card to-primary/5 border border-border rounded-2xl md:rounded-3xl p-5 md:p-10 hover:shadow-xl transition-shadow duration-300">
                  <div className="grid md:grid-cols-[180px,1fr] gap-4 md:gap-8 items-center">
                    <div className="hidden md:block">
                      <img src={blueprintBridge} alt="Brücke Illustration" className="w-full h-auto rounded-2xl" />
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-600 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full text-xs md:text-sm font-medium mb-3 md:mb-4">
                        <Handshake className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        Unsere Mission
                      </div>
                      <h2 className="text-xl md:text-3xl font-bold text-foreground mb-3 md:mb-4">
                        Die Brücke zum Erfolg
                      </h2>
                      <p className="text-muted-foreground text-sm md:text-lg leading-relaxed">
                        Der Fachkräftemangel ist eine der größten Herausforderungen der Energiebranche. 
                        Wir bringen Unternehmen und Spezialisten zusammen, die nicht nur fachlich überzeugen, 
                        sondern auch die Vision teilen, die Energiewende aktiv mitzugestalten.
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Solutions Block */}
              <ScrollReveal delay={0.2}>
                <div className="bg-gradient-to-br from-card to-accent/5 border border-border rounded-2xl md:rounded-3xl p-5 md:p-10 hover:shadow-xl transition-shadow duration-300">
                  <div className="grid md:grid-cols-[1fr,180px] gap-4 md:gap-8 items-center">
                    <div>
                      <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-600 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full text-xs md:text-sm font-medium mb-3 md:mb-4">
                        <Users className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        Unser Ansatz
                      </div>
                      <h2 className="text-xl md:text-3xl font-bold text-foreground mb-3 md:mb-4">
                        Maßgeschneiderte Lösungen
                      </h2>
                      <p className="text-muted-foreground text-sm md:text-lg leading-relaxed mb-4 md:mb-6">
                        Unsere Rekrutierungsstrategien sind speziell auf die Energiebranche abgestimmt. 
                        Durch unser starkes Netzwerk finden wir die richtigen Talente zur richtigen Zeit – 
                        für nachhaltigen Unternehmenserfolg.
                      </p>
                      <p className="text-base md:text-xl font-semibold text-primary flex items-center gap-2">
                        <Zap className="w-4 h-4 md:w-5 md:h-5" />
                        Gemeinsam gestalten wir die Zukunft.
                      </p>
                    </div>
                    <div className="hidden md:block">
                      <img src={blueprintTeam} alt="Team Illustration" className="w-full h-auto rounded-2xl" />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Vision Section - Enhanced Blue Gradient */}
        <section className="py-12 md:py-24 relative overflow-hidden bg-gradient-to-br from-[#0a1628] via-[#1a365d] to-[#0f2847]">
          {/* Animated Gradient Overlays with Amber */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(251,191,36,0.12)_0%,_transparent_50%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(6,182,212,0.08)_0%,_transparent_50%)] pointer-events-none" />
          <div className="absolute top-0 right-0 w-48 md:w-96 h-48 md:h-96 bg-gradient-to-bl from-amber-500/12 to-yellow-400/8 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 md:w-96 h-48 md:h-96 bg-gradient-to-tr from-cyan-400/8 to-blue-500/6 rounded-full blur-3xl" />
          {/* Top Accent Line - Amber */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
          
          <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
            <div className="max-w-5xl mx-auto">
              <ScrollReveal>
                <div className="text-center mb-8 md:mb-12">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-300 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium mb-4 md:mb-6 border border-amber-400/30">
                    <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    Mit Leidenschaft
                  </div>
                  <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4">
                    Unsere Vision
                  </h2>
                  <p className="text-sm md:text-lg text-blue-100/80 max-w-2xl mx-auto px-2">
                    Eine Energiebranche, in der die richtigen Talente an den richtigen Stellen 
                    die Transformation vorantreiben.
                  </p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal direction="up" delay={0.1}>
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-amber-400/20 rounded-2xl md:rounded-3xl p-5 md:p-8 space-y-4 md:space-y-6 max-w-3xl mx-auto shadow-lg shadow-black/10">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-amber-400/30 to-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-amber-300 font-bold text-xs md:text-sm">1</span>
                    </div>
                    <p className="text-blue-100/80 text-sm md:text-base leading-relaxed">
                      Wir bringen Bewerber und Unternehmen in ganz Deutschland zusammen und 
                      leisten damit einen nachhaltigen Beitrag zur Energiebranche.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-amber-400/25 to-yellow-500/15 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-amber-300 font-bold text-xs md:text-sm">2</span>
                    </div>
                    <p className="text-white/80 text-sm md:text-base leading-relaxed">
                      Wir verbinden hochqualifizierte Fachkräfte mit zukunftsweisenden Projekten 
                      in Energieerzeugung, -verteilung und -speicherung.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-amber-400/20 to-yellow-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-amber-300 font-bold text-xs md:text-sm">3</span>
                    </div>
                    <p className="text-white/80 text-sm md:text-base leading-relaxed">
                      Als Brückenbauer schaffen wir maßgeschneiderte Lösungen für den Erfolg 
                      unserer Partner und die positive Transformation der Branche.
                    </p>
                  </div>
                  <div className="pt-3 md:pt-4 border-t border-white/20">
                    <p className="text-base md:text-lg font-semibold text-white text-center flex items-center justify-center gap-2">
                      <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
                      Gemeinsam für eine nachhaltige Zukunft
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
          
          {/* Blue-Yellow Stripe */}
          <div className="absolute bottom-0 left-0 right-0">
            <div className="h-2" style={{ backgroundColor: '#133655' }} />
            <div className="h-1" style={{ background: 'linear-gradient(to right, #d4af37, #f4d03f, #d4af37)' }} />
          </div>
        </section>

      </main>
      <Footer />
    </div>;
};
export default UeberUns;