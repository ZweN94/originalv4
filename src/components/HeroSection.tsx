import { memo } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroLandscape from "@/assets/hero-energy-landscape.png";
import logoHero from "@/assets/logo-hero.png";

// Memoized floating particle component - reduced animation complexity
const FloatingParticle = memo(({ 
  delay = 0, 
  duration = 20, 
  size = 4, 
  left = "50%", 
  top = "50%",
  color = "primary"
}: { 
  delay?: number; 
  duration?: number; 
  size?: number; 
  left?: string; 
  top?: string;
  color?: "primary" | "accent" | "blue";
}) => {
  const colorClasses = {
    primary: "bg-primary/40",
    accent: "bg-accent/35",
    blue: "bg-blue-400/30"
  };

  return (
    <motion.div
      className={`absolute rounded-full ${colorClasses[color]} pointer-events-none will-change-transform`}
      style={{ 
        width: size, 
        height: size, 
        left, 
        top,
        filter: "blur(0.5px)"
      }}
      animate={{
        y: [0, -30, 0],
        opacity: [0.4, 0.7, 0.4],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
});

FloatingParticle.displayName = "FloatingParticle";

// Memoized floating shape - simplified animation
const FloatingShape = memo(({ 
  delay = 0, 
  size = 60, 
  left = "50%", 
  top = "50%",
  type = "circle"
}: { 
  delay?: number; 
  size?: number; 
  left?: string; 
  top?: string;
  type?: "circle" | "ring" | "diamond";
}) => {
  const shapeStyles = {
    circle: "rounded-full bg-gradient-to-br from-primary/10 to-transparent",
    ring: "rounded-full border-2 border-primary/20 bg-transparent",
    diamond: "rotate-45 bg-gradient-to-br from-accent/10 to-transparent"
  };

  return (
    <motion.div
      className={`absolute ${shapeStyles[type]} pointer-events-none will-change-transform`}
      style={{ 
        width: size, 
        height: size, 
        left, 
        top,
      }}
      animate={{
        y: [0, -20, 0],
        opacity: [0.5, 0.7, 0.5],
      }}
      transition={{
        duration: 15 + delay,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
});

FloatingShape.displayName = "FloatingShape";

const HeroSection = memo(() => {
  const { scrollYProgress } = useScroll();
  
  // Optimized parallax transforms using framer-motion's useTransform
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const blob3Y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const landscapeY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.3]);

  return (
    <section id="home" className="relative min-h-screen flex items-start pt-24 md:pt-40 overflow-hidden">
      {/* Blue Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[60%] bg-gradient-to-b from-primary/8 via-primary/3 to-transparent pointer-events-none" />
      
      {/* Gradient Accent Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      {/* Dot Pattern Background with Parallax */}
      <motion.div 
        className="absolute inset-0 dot-pattern opacity-40 will-change-transform"
        style={{ y: backgroundY }}
      />

      {/* Reduced number of floating particles for better performance */}
      <FloatingParticle delay={0} duration={18} size={6} left="15%" top="20%" color="primary" />
      <FloatingParticle delay={2} duration={22} size={4} left="80%" top="15%" color="blue" />
      <FloatingParticle delay={4} duration={20} size={5} left="70%" top="60%" color="accent" />
      <FloatingParticle delay={1} duration={25} size={8} left="25%" top="70%" color="primary" />
      
      {/* Reduced floating shapes */}
      <FloatingShape delay={0} size={80} left="85%" top="25%" type="ring" />
      <FloatingShape delay={2} size={50} left="10%" top="35%" type="circle" />
      <FloatingShape delay={4} size={40} left="75%" top="70%" type="diamond" />
      
      {/* Color Accent Blobs with Parallax - using will-change for GPU acceleration */}
      <motion.div 
        className="absolute top-10 right-[10%] md:top-20 md:right-[20%] w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-primary/15 rounded-full blur-3xl pointer-events-none will-change-transform"
        style={{ y: blobY }}
      />
      <motion.div 
        className="absolute top-[20%] left-[15%] md:left-[25%] w-[180px] md:w-[350px] h-[180px] md:h-[350px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none will-change-transform"
        style={{ y: blob2Y }}
      />
      <motion.div 
        className="absolute bottom-10 left-[5%] md:bottom-20 md:left-[10%] w-[150px] md:w-[300px] h-[150px] md:h-[300px] bg-accent/10 rounded-full blur-3xl pointer-events-none will-change-transform"
        style={{ y: blob3Y }}
      />

      {/* Floating Logo on the right - simplified animation */}
      <motion.div
        className="absolute left-[calc(50%-2rem)] -translate-x-1/2 bottom-[8%] md:translate-x-0 md:left-auto md:right-[20%] md:bottom-[30%] w-[140px] md:w-[200px] lg:w-[280px] z-0 md:z-10 pointer-events-none will-change-transform"
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <img 
          src={logoHero} 
          alt="Jahn Projektpartner Logo" 
          className="w-full h-auto drop-shadow-lg opacity-50 md:opacity-100"
          loading="eager"
          fetchPriority="high"
        />
      </motion.div>
      
      {/* Energy Landscape Illustration with Parallax */}
      <motion.div 
        className="absolute right-0 bottom-0 w-full md:w-[70%] lg:w-[60%] opacity-20 md:opacity-30 pointer-events-none will-change-transform"
        style={{ 
          y: landscapeY,
          maskImage: "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in"
        }}
      >
        <img 
          src={heroLandscape} 
          alt="Renewable energy landscape" 
          className="w-full h-auto object-contain"
          loading="eager"
          fetchPriority="high"
        />
      </motion.div>

      <motion.div 
        className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10 will-change-transform"
        style={{ y: textY, opacity }}
      >
        <div className="max-w-4xl">

          {/* Location Tag */}
          <div className="flex items-center gap-2 mb-4 md:mb-8 opacity-0 animate-fade-up stagger-1">
            <span className="text-xs md:text-sm font-medium text-primary tracking-wide md:tracking-widest uppercase leading-relaxed border-b-2 border-primary/30 pb-2">FACH- UND FÜHRUNGSKRÄFTE FÜR DIE DEKARBONISIERUNG
IHRE VISIONEN FÜR DIE ENERGIEWENDE, UNSERE EXPERTEN FÜR DIE UMSETZUNG</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-semibold leading-[1.2] tracking-tight mb-4 md:mb-8 opacity-0 animate-fade-up stagger-1">
            <span className="text-foreground">Wir finden die Experten</span>
            <br />
            <span className="text-foreground">für Ihre </span>
            <span className="text-gradient">Energiewende:</span>
            <br />
            <span className="text-foreground">Präzise, leidenschaftlich, zuverlässig.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mb-8 md:mb-12 leading-relaxed opacity-0 animate-fade-up stagger-2">
            Seit unserer Gründung verbindet uns eine tiefe Leidenschaft für die
            Energieerzeugung, -speicherung und -verteilung. Unsere Expertise
            ermöglicht es uns, die besten Fach- und Führungskräfte für Ihre
            Anforderungen zu finden.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 opacity-0 animate-fade-up stagger-3">
            <a href="#kontakt" className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity group text-sm md:text-base">
              Kontakt aufnehmen
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform md:w-[18px] md:h-[18px]" />
            </a>
            <a href="#portfolio" className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 border border-border text-foreground font-medium rounded-lg hover:bg-secondary transition-colors text-sm md:text-base">
              Unser Portfolio
            </a>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator - hidden on mobile */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex-col items-center gap-2 hidden md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div 
          className="w-px h-16 bg-gradient-to-b from-transparent via-border to-border"
          animate={{ scaleY: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
});

HeroSection.displayName = "HeroSection";

export default HeroSection;