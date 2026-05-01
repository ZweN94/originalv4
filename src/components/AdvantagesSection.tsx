import { 
  Lightbulb, 
  Zap, 
  Users, 
  MapPin, 
  CheckCircle, 
  Clock 
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import ParallaxBlob from "@/components/ParallaxBlob";

const advantages = [
  {
    icon: Lightbulb,
    title: "Umfassendes Projektverständnis",
    description: "Wir verstehen die Komplexität Ihrer Projekte von Grund auf.",
    color: "from-amber-400/20 to-orange-400/20",
    iconColor: "text-amber-500",
    borderColor: "hover:border-amber-400/40",
  },
  {
    icon: Zap,
    title: "Wir kommen aus der Elektrotechnik",
    description: "Unsere Wurzeln liegen in der Branche, die wir bedienen.",
    color: "from-sky-400/20 to-blue-400/20",
    iconColor: "text-sky-500",
    borderColor: "hover:border-sky-400/40",
  },
  {
    icon: Users,
    title: "Großer Pool an Fach- und Führungskräften",
    description: "Zugang zu einem umfangreichen Netzwerk qualifizierter Experten.",
    color: "from-emerald-400/20 to-teal-400/20",
    iconColor: "text-emerald-500",
    borderColor: "hover:border-emerald-400/40",
  },
  {
    icon: MapPin,
    title: "Deutschlandweite Kandidaten",
    description: "Wir finden die passenden Experten in ganz Deutschland.",
    color: "from-rose-400/20 to-pink-400/20",
    iconColor: "text-rose-500",
    borderColor: "hover:border-rose-400/40",
  },
  {
    icon: CheckCircle,
    title: "Umfassende Vorabprüfung",
    description: "Jeder Kandidat wird sorgfältig auf Ihre Anforderungen geprüft.",
    color: "from-violet-400/20 to-purple-400/20",
    iconColor: "text-violet-500",
    borderColor: "hover:border-violet-400/40",
  },
  {
    icon: Clock,
    title: "Zeitnahe Verfügbarkeit",
    description: "Schnelle Besetzung Ihrer Projektpositionen.",
    color: "from-cyan-400/20 to-teal-400/20",
    iconColor: "text-cyan-500",
    borderColor: "hover:border-cyan-400/40",
  },
];

const AdvantagesSection = () => {
  return (
    <section className="py-16 md:py-32 bg-gradient-to-br from-primary/5 via-secondary/30 to-accent/5 relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30" />
      
      {/* Parallax Color Blobs */}
      <ParallaxBlob speed={100} className="absolute top-1/4 -left-10 md:-left-20 w-[200px] md:w-[350px] h-[200px] md:h-[350px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <ParallaxBlob speed={-80} className="absolute bottom-1/4 -right-10 md:-right-20 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <ScrollReveal variant="blur">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-20">
            <span className="text-xs md:text-sm font-medium text-accent tracking-widest uppercase mb-2 md:mb-4 block">
              Vorteile
            </span>
            <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold mb-4 md:mb-6 text-foreground">
              Profitieren Sie auch
            </h2>
            <p className="text-muted-foreground text-sm md:text-lg">
              Wir bieten Ihnen einen einzigartigen Zugang zu qualifizierten
              Fachkräften für die Energiebranche.
            </p>
          </div>
        </ScrollReveal>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {advantages.map((advantage, index) => (
            <ScrollReveal key={advantage.title} delay={index * 0.08} variant="scale">
              <div
                className={`group bg-card p-5 md:p-8 rounded-xl md:rounded-2xl border border-border ${advantage.borderColor} transition-all duration-500 hover:shadow-lg h-full relative overflow-hidden`}
              >
                {/* Subtle gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${advantage.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <div className={`w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-gradient-to-br ${advantage.color} flex items-center justify-center mb-4 md:mb-6 transition-all duration-300 group-hover:scale-110`}>
                    <advantage.icon className={`w-5 h-5 md:w-7 md:h-7 ${advantage.iconColor} transition-colors`} />
                  </div>
                  <h3 className="font-display text-base md:text-xl font-semibold mb-2 md:mb-3 text-foreground">
                    {advantage.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {advantage.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;
