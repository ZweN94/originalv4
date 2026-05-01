import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import ParallaxBlob from "@/components/ParallaxBlob";
import energyProductionBg from "@/assets/energy-production-bg.png";
import energyDistributionBg from "@/assets/energy-distribution-bg.png";
import energyStorageBg from "@/assets/energy-storage-bg.png";
import iconProjectmanagement from "@/assets/icon-projectmanagement.png";
import iconConstruction from "@/assets/icon-construction.png";
import iconEngineering from "@/assets/icon-engineering.png";
import { Target, Eye, Zap, Sun, Wind, Droplets, Leaf, ThermometerSun, Cable, Factory, Gauge, Building2, Battery, BarChart3, Activity, TrendingDown, Clock, RefreshCw, ClipboardList, HardHat, Wrench, AlertTriangle, Coins, Settings, FileText, Users, Briefcase, Network, PenTool, Plug, Calculator, Sparkles, Heart, CheckCircle } from "lucide-react";

const advantages = [
  {
    icon: Target,
    title: "Präzise",
    description: "Dank unserer tiefen technischen Expertise und umfassenden Branchenkenntnis vermitteln wir ausschließlich Kandidaten, die perfekt zu Ihrem Projekt passen. Wir gewährleisten eine exakte Auswahl, damit Sie echte Fachleute in Ihrem Team haben, die Ihre Ziele sicher und nachhaltig voranbringen.",
    gradient: "from-amber-400 to-orange-500",
    bgGradient: "from-amber-400/20 to-orange-500/20",
    borderColor: "border-amber-400/30 hover:border-amber-400/60"
  },
  {
    icon: Eye,
    title: "Transparent",
    description: "Sie zahlen nur, wenn wir erfolgreich sind. Es gibt weder eine Retainergebühr noch versteckte Kosten. Wir setzen auf einen klaren, nachvollziehbaren Ansatz, der vollständig auf Ihre Bedürfnisse und Zufriedenheit ausgerichtet ist.",
    gradient: "from-cyan-400 to-blue-500",
    bgGradient: "from-cyan-400/20 to-blue-500/20",
    borderColor: "border-cyan-400/30 hover:border-cyan-400/60"
  },
  {
    icon: Zap,
    title: "Effizient",
    description: "Innerhalb von vier bis acht Wochen sind unsere Experten einsatzbereit. Durch einen schlanken und optimierten Prozess stellen wir sicher, dass Ihr Team schnell die benötigte Unterstützung erhält, um Ihre Projekte zuverlässig umzusetzen.",
    gradient: "from-emerald-400 to-teal-500",
    bgGradient: "from-emerald-400/20 to-teal-500/20",
    borderColor: "border-emerald-400/30 hover:border-emerald-400/60"
  }
];

const energyProduction = [
  { icon: Sun, label: "Solarenergie" },
  { icon: Wind, label: "Windenergie" },
  { icon: Droplets, label: "Wasserkraft" },
  { icon: Leaf, label: "Biomasse" },
  { icon: ThermometerSun, label: "Geothermie" }
];

const energyDistribution = [
  { icon: Cable, label: "Freileitungsbau und Kabeltiefbau" },
  { icon: Factory, label: "Schaltanlagenbau Mittel- und Hochspannung" },
  { icon: Gauge, label: "Primär-/Sekundärtechnik" },
  { icon: Building2, label: "Umspannwerke und Transformatoren" },
  { icon: Zap, label: "Pipelinebau / Gas- und Wasserstofftransport" }
];

const energyStorage = [
  { icon: Battery, label: "Großbatteriespeichersysteme" },
  { icon: BarChart3, label: "Speichermanagement" },
  { icon: Activity, label: "Netzstabilität" },
  { icon: TrendingDown, label: "Lastspitzenkappung" },
  { icon: Clock, label: "Lebensdaueranalyse" },
  { icon: RefreshCw, label: "Sekundärregelleistung" }
];

const projectManagement = [
  { icon: AlertTriangle, title: "Risikomanagement", description: "Identifikation, Bewertung und Steuerung von Risiken." },
  { icon: Coins, title: "Kostenmanagement", description: "Überwachung und Optimierung von Budgets (Cost Controller)." },
  { icon: ClipboardList, title: "Projektcontrolling", description: "Sicherstellung der Zielerreichung durch effektive Kontrolle." },
  { icon: RefreshCw, title: "Change Management", description: "Professionelle Handhabung von Änderungen während des Projektverlaufs." },
  { icon: FileText, title: "Claim Management", description: "Bearbeitung und Abwicklung von Nachtragsforderungen." },
  { icon: Settings, title: "Project Management Office (PMO)", description: "Organisation der Projektstruktur und Unterstützung des Projektmanagements." }
];

const projectLeadership = [
  { icon: Briefcase, title: "Projektleiter", description: "Ganzheitliche Führung von Projekten." },
  { icon: Users, title: "Fachprojektleiter", description: "Betreuung von projektspezifischen Teilbereichen." },
  { icon: HardHat, title: "Oberbauleiter", description: "Überwachung der Baustelle und Koordination der Gewerke." },
  { icon: Wrench, title: "Fachbauleiter", description: "Leitung spezialisierter Gewerke zur Qualitätssicherung." }
];

const engineering = [
  { icon: Network, title: "Netzanschlüsse", description: "Planung und Umsetzung für Photovoltaik- und Windenergieanlagen." },
  { icon: PenTool, title: "Rohrleitungsplanung", description: "Erstellung von präzisen Rohrleitungsplänen." },
  { icon: Factory, title: "Schaltanlagen", description: "Konstruktion und Entwicklung." },
  { icon: Calculator, title: "Tragwerksplanung und Statik", description: "Spezialisierung im Bauingenieurwesen." },
  { icon: Plug, title: "Elektrotechnik", description: "Planung und Umsetzung elektrotechnischer Anlagen." },
  { icon: Gauge, title: "EMSR-Technik", description: "Expertise in Elektro-Mess-, Steuerungs- und Regelungstechnik." },
  { icon: Building2, title: "TGA", description: "Technische Gebäudeausrüstung in den Bereichen Elektrotechnik und HKLS (Heizung, Klima, Lüftung, Sanitär)." }
];

const Portfolio = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section - Portfolio: Technisch & Professionell */}
        <section className="relative pt-32 md:pt-40 pb-20 md:pb-32 overflow-hidden" style={{ backgroundColor: '#133655' }}>
          {/* Subtle geometric pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-[5%] w-32 h-32 border border-white/20 rotate-45" />
            <div className="absolute top-40 right-[10%] w-24 h-24 border border-white/15 rotate-12" />
            <div className="absolute bottom-20 left-[15%] w-20 h-20 border border-white/10 -rotate-12" />
          </div>
          
          {/* Gradient orbs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-400/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-400/10 to-transparent rounded-full blur-3xl" />
          
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-8 border border-white/20">
                <Briefcase className="w-4 h-4" />
                Unsere Expertise
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Gemeinsam finden wir{" "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent">Ihre Talente</span>
              </h1>
              <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
                Wir verbinden die besten Fachkräfte mit zukunftsweisenden Projekten – 
                persönlich, transparent und mit Leidenschaft.
              </p>
              
              {/* Feature pills */}
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
                  <span className="text-lg">🤝</span>
                  <span className="text-white/80 text-sm">Persönliche Betreuung</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
                  <span className="text-lg">⚡</span>
                  <span className="text-white/80 text-sm">Schnelle Vermittlung</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
                  <span className="text-lg">🎯</span>
                  <span className="text-white/80 text-sm">Passgenaue Matches</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Golden accent line at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(to right, transparent, #d4af37, #f4d03f, #d4af37, transparent)' }} />
        </section>

        {/* Direktvermittlung Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-muted/30 to-accent/5">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <div className="bg-card/80 backdrop-blur-sm border border-border rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
                  <div className="absolute top-4 right-4 text-6xl opacity-20">🎯</div>
                  <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                    <Users className="w-4 h-4" />
                    Unser Ansatz
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                    Direktvermittlung mit Herz
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    Wir glauben an echte Verbindungen. Deshalb nehmen wir uns Zeit, Sie und Ihre Anforderungen 
                    wirklich zu verstehen. So finden wir Kandidaten, die nicht nur fachlich überzeugen, 
                    sondern auch menschlich perfekt in Ihr Team passen.
                  </p>
                  <p className="text-primary font-medium flex items-center justify-center gap-2">
                    <span className="text-xl">✨</span>
                    Erfolg basiert auf den richtigen Menschen
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Advantages Section */}
        <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-br from-[#0a1628] via-[#1a365d] to-[#0f2847]">
          {/* Colorful gradient overlays */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(251,191,36,0.15)_0%,_transparent_50%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(6,182,212,0.12)_0%,_transparent_50%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(52,211,153,0.08)_0%,_transparent_40%)] pointer-events-none" />
          
          {/* Animated blobs */}
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-br from-amber-400/20 to-orange-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-gradient-to-br from-cyan-400/15 to-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-emerald-400/10 to-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
          
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-5xl mx-auto">
              <ScrollReveal>
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400/20 to-yellow-400/20 text-amber-300 px-5 py-2.5 rounded-full text-sm font-medium mb-6 border border-amber-400/30 shadow-lg shadow-amber-500/10">
                    <span className="text-lg">💡</span>
                    Warum wir?
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Das macht uns <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">besonders</span>
                  </h2>
                  <p className="text-white/80 max-w-2xl mx-auto">
                    Wir sind mehr als nur Vermittler – wir sind Ihr Partner auf dem Weg zum perfekten Team.
                  </p>
                </div>
              </ScrollReveal>
              
              <div className="grid md:grid-cols-3 gap-8">
                {advantages.map((advantage, index) => (
                  <ScrollReveal key={advantage.title} delay={index * 0.1}>
                    <div className={`bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border ${advantage.borderColor} rounded-3xl p-8 hover:from-white/15 hover:to-white/8 transition-all duration-500 h-full group shadow-xl shadow-black/20 relative overflow-hidden`}>
                      {/* Card glow effect */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${advantage.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />
                      
                      <div className="relative z-10">
                        <div className={`w-16 h-16 bg-gradient-to-br ${advantage.bgGradient} border border-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                          <advantage.icon className={`w-8 h-8 bg-gradient-to-r ${advantage.gradient} bg-clip-text`} style={{ color: 'white' }} />
                        </div>
                        <h3 className={`text-xl font-semibold mb-4 bg-gradient-to-r ${advantage.gradient} bg-clip-text text-transparent`}>
                          {advantage.title}
                        </h3>
                        <p className="text-white/80 leading-relaxed">
                          {advantage.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
              
            </div>
          </div>
          
          {/* Bottom accent line */}
          <div className="absolute bottom-0 left-0 right-0">
            <div className="h-1 bg-gradient-to-r from-amber-400/40 via-cyan-400/60 to-emerald-400/40" />
          </div>
        </section>

        {/* Business Fields Section - Freundliches, helles Design */}
        <section className="py-16 md:py-24 relative overflow-hidden">
          {/* Rich gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-amber-50/30 to-blue-50/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(251,191,36,0.15)_0%,_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(59,130,246,0.12)_0%,_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.08)_0%,_transparent_40%)]" />
          
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          
          {/* Parallax Background Elements */}
          <ParallaxBlob speed={50} className="absolute -top-10 right-[5%] w-[500px] h-[500px] bg-gradient-to-br from-amber-400/20 to-orange-300/10 rounded-full blur-3xl pointer-events-none" />
          <ParallaxBlob speed={-40} className="absolute -bottom-20 left-[5%] w-[450px] h-[450px] bg-gradient-to-br from-blue-400/15 to-cyan-300/10 rounded-full blur-3xl pointer-events-none" />
          <ParallaxBlob speed={30} className="absolute top-1/2 left-1/3 w-[350px] h-[350px] bg-gradient-to-br from-emerald-400/12 to-teal-300/8 rounded-full blur-3xl pointer-events-none" />
          
          {/* Floating geometric shapes with glow */}
          <ParallaxBlob speed={70} className="absolute top-20 left-[8%] pointer-events-none">
            <div className="w-20 h-20 border-2 border-amber-400/30 rotate-45 rounded-xl shadow-lg shadow-amber-400/10" />
          </ParallaxBlob>
          <ParallaxBlob speed={-60} className="absolute bottom-32 right-[12%] pointer-events-none">
            <div className="w-16 h-16 border-2 border-blue-400/25 rotate-12 rounded-full shadow-lg shadow-blue-400/10" />
          </ParallaxBlob>
          <ParallaxBlob speed={45} className="absolute top-40 right-[6%] pointer-events-none">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400/20 to-teal-400/10 rotate-45 rounded-lg" />
          </ParallaxBlob>
          <ParallaxBlob speed={-35} className="absolute bottom-48 left-[20%] pointer-events-none">
            <div className="w-14 h-14 border border-amber-300/20 -rotate-12 rounded-lg" />
          </ParallaxBlob>
          
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <div className="text-center mb-16">
                  <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                    <Zap className="w-4 h-4" />
                    Branchen-Expertise
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                    Unsere Geschäftsfelder
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                    Die Energiewende braucht die besten Köpfe. Wir kennen die Branche und finden genau die Talente, 
                    die Ihre Projekte voranbringen – von der Erzeugung bis zur Speicherung.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Energy Production */}
                <ScrollReveal delay={0.1}>
                  <div className="relative bg-card border border-border/60 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 h-full overflow-hidden">
                    {/* Background Image */}
                    <div 
                      className="absolute inset-0 opacity-[0.08]"
                      style={{
                        backgroundImage: `url(${energyProductionBg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center mb-5 border border-amber-200/50">
                        <Sun className="w-6 h-6 text-amber-600" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-5">
                        Energieerzeugung
                      </h3>
                      <ul className="space-y-3">
                        {energyProduction.map((item) => (
                          <li key={item.label} className="flex items-center gap-3 text-muted-foreground text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                            <span>{item.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Energy Distribution */}
                <ScrollReveal delay={0.2}>
                  <div className="relative bg-card border border-border/60 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 h-full overflow-hidden">
                    {/* Background Image */}
                    <div 
                      className="absolute inset-0 opacity-[0.08]"
                      style={{
                        backgroundImage: `url(${energyDistributionBg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center mb-5 border border-blue-200/50">
                        <Cable className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-5">
                        Energieverteilung
                      </h3>
                      <ul className="space-y-3">
                        {energyDistribution.map((item) => (
                          <li key={item.label} className="flex items-center gap-3 text-muted-foreground text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                            <span>{item.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Energy Storage */}
                <ScrollReveal delay={0.3}>
                  <div className="relative bg-card border border-border/60 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 h-full overflow-hidden">
                    {/* Background Image */}
                    <div 
                      className="absolute inset-0 opacity-[0.08]"
                      style={{
                        backgroundImage: `url(${energyStorageBg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center mb-5 border border-emerald-200/50">
                        <Battery className="w-6 h-6 text-emerald-600" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-5">
                        Energiespeicherung
                      </h3>
                      <ul className="space-y-3">
                        {energyStorage.map((item) => (
                          <li key={item.label} className="flex items-center gap-3 text-muted-foreground text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                            <span>{item.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Core Competencies Section - Freundliches Design */}
        <section className="py-16 md:py-24 relative overflow-hidden">
          {/* Rich gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-slate-50 to-teal-50/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(99,102,241,0.12)_0%,_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(20,184,166,0.10)_0%,_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(251,146,60,0.08)_0%,_transparent_40%)]" />
          
          {/* Dot pattern overlay */}
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          
          {/* Parallax Background Elements */}
          <ParallaxBlob speed={-55} className="absolute -top-20 left-[3%] w-[450px] h-[450px] bg-gradient-to-br from-indigo-400/18 to-purple-300/10 rounded-full blur-3xl pointer-events-none" />
          <ParallaxBlob speed={45} className="absolute -bottom-10 right-[5%] w-[500px] h-[500px] bg-gradient-to-br from-teal-400/15 to-cyan-300/10 rounded-full blur-3xl pointer-events-none" />
          <ParallaxBlob speed={-30} className="absolute top-1/3 right-1/4 w-[380px] h-[380px] bg-gradient-to-br from-orange-400/12 to-amber-300/8 rounded-full blur-3xl pointer-events-none" />
          
          {/* Floating geometric elements with glow */}
          <ParallaxBlob speed={65} className="absolute top-16 right-[10%] pointer-events-none">
            <div className="w-18 h-18 border-2 border-indigo-400/25 -rotate-12 rounded-xl shadow-lg shadow-indigo-400/10" />
          </ParallaxBlob>
          <ParallaxBlob speed={-50} className="absolute bottom-24 left-[6%] pointer-events-none">
            <div className="w-14 h-14 border-2 border-teal-400/25 rotate-45 rounded-full shadow-lg shadow-teal-400/10" />
          </ParallaxBlob>
          <ParallaxBlob speed={40} className="absolute top-1/2 left-[4%] pointer-events-none">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400/20 to-amber-400/10 -rotate-12 rounded-lg" />
          </ParallaxBlob>
          <ParallaxBlob speed={-35} className="absolute top-32 left-[25%] pointer-events-none">
            <div className="w-12 h-12 border border-purple-300/20 rotate-12 rounded-lg" />
          </ParallaxBlob>
          
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-400/30 to-transparent" />
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                    Unsere Kernkompetenzen
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
                    Als Projektpartner in der Energiebranche bieten wir Ihnen hochqualifizierte Fach- und Führungskräfte mit 
                    umfassendem Know-how in verschiedenen Schlüsselbereichen. Unsere Kandidaten zeichnen sich durch 
                    folgende Kernkompetenzen aus:
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Project Management */}
                <ScrollReveal direction="left">
                  <div className="bg-card border border-border/60 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 h-full">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center mb-5 border border-indigo-200/50">
                      <img src={iconProjectmanagement} alt="Projektmanagement" className="w-7 h-7 object-contain" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-5">
                      Projektmanagement und -controlling
                    </h3>
                    <ul className="space-y-3">
                      {projectManagement.map((item) => (
                        <li key={item.title} className="flex items-start gap-3">
                          <item.icon className="w-4 h-4 text-primary/70 flex-shrink-0 mt-0.5" />
                          <div className="text-sm">
                            <span className="font-medium text-foreground">{item.title}:</span>
                            <span className="text-muted-foreground ml-1">{item.description}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                {/* Project Leadership */}
                <ScrollReveal>
                  <div className="bg-card border border-border/60 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 h-full">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl flex items-center justify-center mb-5 border border-orange-200/50">
                      <img src={iconConstruction} alt="Bauleitung" className="w-7 h-7 object-contain" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-5">
                      Projekt- und Bauleitung
                    </h3>
                    <ul className="space-y-3">
                      {projectLeadership.map((item) => (
                        <li key={item.title} className="flex items-start gap-3">
                          <item.icon className="w-4 h-4 text-primary/70 flex-shrink-0 mt-0.5" />
                          <div className="text-sm">
                            <span className="font-medium text-foreground">{item.title}:</span>
                            <span className="text-muted-foreground ml-1">{item.description}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                {/* Engineering */}
                <ScrollReveal direction="right">
                  <div className="bg-card border border-border/60 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 h-full">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-xl flex items-center justify-center mb-5 border border-teal-200/50">
                      <img src={iconEngineering} alt="Engineering" className="w-7 h-7 object-contain" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-5">
                      Engineering
                    </h3>
                    <ul className="space-y-3">
                      {engineering.map((item) => (
                        <li key={item.title} className="flex items-start gap-3">
                          <item.icon className="w-4 h-4 text-primary/70 flex-shrink-0 mt-0.5" />
                          <div className="text-sm">
                            <span className="font-medium text-foreground">{item.title}:</span>
                            <span className="text-muted-foreground ml-1">{item.description}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Blue CTA Section - Enhanced */}
        <section className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-br from-[#0a1628] via-[#1a365d] to-[#0f2847]">
          {/* Animated Gradient Overlays with Amber */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(251,191,36,0.12)_0%,_transparent_50%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(6,182,212,0.08)_0%,_transparent_50%)] pointer-events-none" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-500/12 to-yellow-400/8 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-400/8 to-blue-500/6 rounded-full blur-3xl" />
          {/* Top Accent Line - Amber */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-5xl mx-auto">
              <ScrollReveal>
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-300 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-amber-400/30">
                    <Heart className="w-4 h-4" />
                    Ihr Erfolg ist unser Antrieb
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                    Bereit für Ihr nächstes Projekt?
                  </h2>
                  <p className="text-lg text-blue-100/80 max-w-2xl mx-auto">
                    Lassen Sie uns gemeinsam die passenden Talente für Ihre Energieprojekte finden.
                  </p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal delay={0.1}>
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-amber-400/20 rounded-3xl p-8 max-w-3xl mx-auto shadow-lg shadow-black/10">
                  <div className="grid md:grid-cols-3 gap-6 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400/30 to-yellow-500/20 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-amber-300" />
                      </div>
                      <p className="text-white/80">Kostenlose Erstberatung</p>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400/25 to-yellow-500/15 rounded-full flex items-center justify-center">
                        <Zap className="w-6 h-6 text-amber-300" />
                      </div>
                      <p className="text-white/80">Schnelle Vermittlung</p>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400/20 to-yellow-500/10 rounded-full flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-amber-300" />
                      </div>
                      <p className="text-white/80">Passgenaue Experten</p>
                    </div>
                  </div>
                  <div className="pt-6 mt-6 border-t border-amber-400/20 text-center">
                    <p className="text-lg font-semibold text-white flex items-center justify-center gap-2">
                      <Sparkles className="w-5 h-5 text-amber-300" />
                      Gemeinsam für die Energiewende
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
    </div>
  );
};

export default Portfolio;
