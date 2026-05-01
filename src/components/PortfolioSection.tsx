import { ArrowRight, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import portfolioPattern from "@/assets/portfolio-pattern.png";
import ScrollReveal from "@/components/ScrollReveal";
import ParallaxBlob from "@/components/ParallaxBlob";

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-16 md:py-32 relative overflow-hidden bg-gradient-to-br from-[#0a1628] via-[#1a365d] to-[#0f2847]">
      {/* Animated Gradient Overlay with Amber accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(251,191,36,0.12)_0%,_transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(6,182,212,0.10)_0%,_transparent_50%)] pointer-events-none" />
      
      {/* Parallax Color Blobs with amber and cyan colors */}
      <ParallaxBlob speed={80} className="absolute -bottom-20 -left-20 w-[400px] md:w-[700px] h-[400px] md:h-[700px] bg-gradient-to-tr from-amber-500/15 to-yellow-400/10 rounded-full blur-3xl pointer-events-none" />
      <ParallaxBlob speed={-60} className="absolute top-0 -right-20 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-gradient-to-bl from-cyan-400/12 to-blue-500/8 rounded-full blur-3xl pointer-events-none" />
      <ParallaxBlob speed={40} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-amber-400/8 rounded-full blur-3xl pointer-events-none" />
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }} />
      
      {/* Abstract Pattern Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage: `url(${portfolioPattern})`,
          backgroundRepeat: 'repeat-x',
          backgroundSize: 'auto 100%',
          backgroundPosition: 'center bottom',
        }}
      />
      
      {/* Top Accent Line - Amber */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
        <ScrollReveal direction="up" variant="blur">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-xs md:text-sm font-medium text-amber-300 tracking-widest uppercase mb-2 md:mb-4 block">
              Portfolio
            </span>
            <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold mb-4 md:mb-6 text-white">
              Unser Portfolio
            </h2>
            <p className="text-blue-100/80 text-sm md:text-lg leading-relaxed mb-3 md:mb-4">
              Ob kurzfristige Unterstützung oder langfristige – Sie entscheiden.
            </p>
            <p className="text-blue-100/80 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
              Wir sind Ihr Projektpartner mit großer Affinität zur Energiebranche. 
              Dabei bieten wir Unternehmen eine Rundumbetreuung, wenn es um Ihre wichtigen Projektvakanzen geht.
            </p>
            <p className="text-white text-sm md:text-lg font-medium mb-6 md:mb-8">
              Von der Planung des Personalbedarfs, bis hin zur Einstellung oder Überlassung der Experten
            </p>
            
            {/* Direktvermittlung Card - Enhanced with Amber */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-amber-400/20 rounded-xl md:rounded-2xl p-5 md:p-8 mb-6 md:mb-8 hover:from-white/15 hover:to-white/8 hover:border-amber-400/40 transition-all duration-300 max-w-lg mx-auto group shadow-lg shadow-black/10">
              <div className="flex items-center justify-center gap-3 md:gap-4 mb-3">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br from-amber-400/30 to-yellow-500/20 flex items-center justify-center flex-shrink-0 group-hover:from-amber-400/40 group-hover:to-yellow-500/30 transition-all duration-300 shadow-lg shadow-amber-500/10">
                  <Users className="w-6 h-6 md:w-8 md:h-8 text-amber-300" />
                </div>
                <h3 className="font-display text-lg md:text-2xl font-semibold text-white">
                  Direktvermittlung
                </h3>
              </div>
              <p className="text-blue-100/80 text-sm md:text-base leading-relaxed">
                Mit unserem bewährten Direktvermittlungsmodell finden wir Kandidaten, die fachlich und sozial optimal in Ihr Team passen und sofort Mehrwert für Ihre Projekte schaffen.
              </p>
            </div>

            <Button asChild size="default" className="group bg-gradient-to-r from-amber-400 to-yellow-500 text-primary hover:from-amber-500 hover:to-yellow-600 shadow-lg shadow-amber-500/20 w-full sm:w-auto font-semibold">
              <Link to="/portfolio">
                Mehr erfahren
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
      
      {/* Bottom Accent Line - Amber */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
    </section>
  );
};

export default PortfolioSection;
