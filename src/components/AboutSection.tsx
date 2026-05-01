import { memo, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import aboutIllustration from "@/assets/about-illustration.png";
import founderPhoto from "@/assets/founder-homepage.png";
import ScrollReveal from "@/components/ScrollReveal";
import { motion, useScroll, useTransform } from "framer-motion";

const AboutSection = memo(() => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 150]);
  const y3 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <section ref={sectionRef} id="about" className="relative py-16 md:py-32 overflow-hidden">
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      
      {/* Parallax Color Accent Blobs */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-10 left-5 md:top-20 md:left-10 w-48 md:w-72 h-48 md:h-72 bg-primary/10 rounded-full blur-3xl" 
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-10 right-5 md:bottom-20 md:right-10 w-64 md:w-96 h-64 md:h-96 bg-accent/10 rounded-full blur-3xl" 
      />
      <motion.div 
        style={{ y: y3 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 md:w-80 h-48 md:h-80 bg-primary/5 rounded-full blur-3xl" 
      />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center max-w-6xl mx-auto">
          {/* Image with Founder Photo */}
          <ScrollReveal direction="left" variant="blur">
            <motion.div style={{ y: imageY, scale }} className="relative">
              <motion.div 
                style={{ y: y2 }}
                className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl md:rounded-3xl blur-2xl transform -rotate-3" 
              />
              <img 
                src={aboutIllustration} 
                alt="Energieinfrastruktur mit Windkraftanlagen und Solaranlagen"
                className="relative rounded-2xl md:rounded-3xl shadow-2xl w-full"
              />
              
              {/* Founder Card Overlay */}
              <div className="absolute -bottom-4 -left-2 md:-bottom-6 md:-left-6 bg-card/95 backdrop-blur-sm border border-border rounded-xl md:rounded-2xl p-3 md:p-4 shadow-xl max-w-[85%] md:max-w-none">
                <div className="flex items-center gap-3 md:gap-4">
                  <img 
                    src={founderPhoto} 
                    alt="Angelo Jahn - Gründer" 
                    className="w-14 h-14 md:w-20 md:h-20 rounded-full object-cover border-2 border-primary/30 shadow-lg flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="font-semibold text-base md:text-lg text-foreground truncate">Angelo Jahn</h4>
                    <p className="text-xs md:text-sm text-muted-foreground">Gründer & Geschäftsführer</p>
                    <p className="text-xs text-primary mt-0.5 md:mt-1 hidden sm:block">Personalvermittlung in der Energiebranche</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>
          
          {/* Content */}
          <ScrollReveal direction="right" delay={0.1} variant="spring">
            <div className="space-y-4 md:space-y-6 mt-8 lg:mt-0">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium">
                <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4" />
                Über uns
              </div>
              
              <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Ihr Partner für die{" "}
                <span className="text-gradient">Energiewende</span>
              </h2>
              
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Wir verbinden erstklassige Talente mit zukunftsweisenden Projekten in der Energiebranche. 
                Mit tiefem Fachwissen und praxisnaher Erfahrung finden wir die richtigen Experten 
                für Ihren Erfolg.
              </p>
              
              
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div className="bg-card border border-border rounded-lg md:rounded-xl p-3 md:p-4 text-center hover:border-primary/30 transition-colors">
                  <span className="text-xl md:text-2xl font-bold text-gradient block">100+</span>
                  <span className="text-xs md:text-sm text-muted-foreground">Persönliche Interviews</span>
                </div>
                <div className="bg-card border border-border rounded-lg md:rounded-xl p-3 md:p-4 text-center hover:border-primary/30 transition-colors">
                  <span className="text-xl md:text-2xl font-bold text-gradient block">20+</span>
                  <span className="text-xs md:text-sm text-muted-foreground">Erfolgreiche Projekte</span>
                </div>
              </div>
              
              <Link to="/ueber-uns">
                <Button size="default" className="group bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
                  Mehr erfahren
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
});

AboutSection.displayName = "AboutSection";

export default AboutSection;
