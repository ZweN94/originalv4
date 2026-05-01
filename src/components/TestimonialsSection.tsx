import { Star, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import ParallaxBlob from "@/components/ParallaxBlob";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Pollak Mathias",
    timeAgo: "vor 6 Tagen",
    content: "Das Vorstellungsgespräch und die anschließende Organisation der Hospitation verlief reibungslos und sehr professionell. Die Kommunikation war jederzeit transparent, freundlich und zuverlässig. Auf Fragen wurde schnell eingegangen und ich habe mich während des gesamten Prozesses sehr gut betreut gefühlt.",
    rating: 5,
  },
  {
    name: "Rogge Christopher",
    timeAgo: "vor einem Monat",
    content: "Die Zusammenarbeit mit Angelo Jahn während meiner Bewerbungsphase war sehr professionell. Vom Vorstellungsgespräch bis zur Einstellung wurde ich bestens betreut. Hr. Jahn konnte mir immer alle Fragen schnellstmöglich beantworten und war immer sehr freundlich.",
    rating: 5,
  },
  {
    name: "Pa Ca",
    timeAgo: "vor einem Monat",
    content: "Herr Jahn trat als Recruiter für meinen nun neuen AG aktiv an mich heran und ermöglichte mir so eine interessante Chance durchzustarten. Vom ersten Gespräch über einen Besuch im Betrieb, bis zum Vertragsabschluss wurde ich hervorragend betreut.",
    rating: 5,
  },
  {
    name: "Thorsten Heid",
    timeAgo: "vor einem Monat",
    content: "Ich wurde im gesamten Bewerbungsprozess von Angelo Jahn begleitet – und ich kann ihn wirklich von Herzen weiterempfehlen. Angelo ist ein selbstständiger Recruiter, der seine Arbeit nicht nur professionell, sondern auch mit Herz macht.",
    rating: 5,
  },
  {
    name: "Simone Baumann",
    timeAgo: "vor einem Monat",
    content: "Herr Jahn ist ein sehr professioneller, kompetenter und freundlicher Recruiter. Über eine Plattform haben wir uns kennengelernt, und ich wurde von Herrn Jahn durch meinen Bewerbungsprozess geführt.",
    rating: 5,
  },
  {
    name: "Erkan Achmtk",
    timeAgo: "vor einem Monat",
    content: "Die Zusammenarbeit mit Angelo war absolut top! Der gesamte Prozess lief super professionell, transparent und angenehm ab. Angelo hat mich von Anfang bis Ende begleitet, regelmäßig informiert und Gespräche sowie Hospitationen organisiert.",
    rating: 5,
  },
  {
    name: "Dirk Schmitting",
    timeAgo: "vor einem Monat",
    content: "Angelo hat mich von Beginn der Bewerbung bis hin zur Einstellung begleitet. Seine Arbeit als Recruiter ist mehr als professionell. Ein sehr angenehmer Gesprächspartner mit herausragender Fachkompetenz.",
    rating: 5,
  },
  {
    name: "Dario Fiorelli",
    timeAgo: "vor einem Monat",
    content: "Herr Jahn macht wirklich einen hervorragenden Job. Er ist ein äußerst professioneller Recruiter, der jederzeit erreichbar ist, zuverlässig unterstützt und einen durch den gesamten Prozess sicher begleitet. Die Kommunikation war durchweg klar, wertschätzend und zielgerichtet.",
    rating: 5,
  },
  {
    name: "Daniel",
    timeAgo: "vor 4 Wochen",
    content: "Über eine Plattform hat mich Herr Jahn kontaktiert und mich von da an in allen Schritten äußerst professionell, zuvorkommend und zuverlässig durch den kompletten Bewerbungsprozess bis hin zum erfolgreichen Vertragsabschluss begleitet.",
    rating: 5,
  },
  {
    name: "Alexander Schulz",
    timeAgo: "vor einem Monat",
    content: "Ich wurde von Jahn äußerst professionell begleitet. Er hat alle Schritte zuverlässig in die Wege geleitet und mich während des gesamten Prozesses unterstützt. Auf Fragen erhielt ich immer schnelle und freundliche Antworten. Sehr weiterzuempfehlen!",
    rating: 5,
  },
  {
    name: "Christian Wistowski",
    timeAgo: "vor einem Monat",
    content: "Durch das Recruiting von Herrn Jahn bin ich überhaupt zu meiner neuen Stelle gekommen, dafür nochmal vielen Dank. Er hat jederzeit meine Fragen mit höchster Professionalität beantworten können.",
    rating: 5,
  },
  {
    name: "Jonas Konn",
    timeAgo: "vor einem Monat",
    content: "Top Unterstützung! Angelo war während des gesamten Bewerbungsprozesses an meiner Seite und hat alles super koordiniert. Durch seine professionelle Begleitung verlief alles reibungslos. Absolut empfehlenswert!",
    rating: 5,
  },
  {
    name: "Steven Burgart",
    timeAgo: "vor einem Monat",
    content: "Habe mit Herr Jahn innerhalb eines Bewerbungsprozesses zusammengearbeitet. Die Kommunikation und Betreuung durch Ihn als selbstständiger Recruiter war hervorragend.",
    rating: 5,
  },
  {
    name: "Bella Maljugin",
    timeAgo: "vor 11 Monaten",
    content: "Wir arbeiten mit Jahn Projektpartner gelegentlich an gemeinsamen Projekten. Der Inhaber Angelo ist absoluter Experte im Bereich der Energiewende und betreut seine Nische mit Leidenschaft. Empfehlenswerte Anlaufstelle für Fachpersonal im Bereich erneuerbare Energien.",
    rating: 5,
  },
];

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-32 relative overflow-hidden bg-gradient-to-tl from-primary/5 via-muted/30 to-accent/5">
      {/* Color Accent Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-yellow-400 to-accent" />
      
      {/* Parallax Background Elements */}
      <ParallaxBlob speed={70} className="absolute top-0 right-0 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-primary/8 rounded-full blur-3xl pointer-events-none" />
      <ParallaxBlob speed={-90} className="absolute bottom-0 left-0 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-accent/8 rounded-full blur-3xl pointer-events-none" />
      <ParallaxBlob speed={50} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
        <ScrollReveal variant="blur">
          <div className="text-center mb-8 md:mb-16">
            <span className="text-xs md:text-sm font-medium text-accent tracking-widest uppercase mb-2 md:mb-4 block">
              Kundenstimmen
            </span>
            <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold mb-4 md:mb-6 text-foreground">
              Das sagen unsere Partner
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4 flex-wrap">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-base md:text-lg font-semibold text-foreground">5.0</span>
              <span className="text-xs md:text-sm text-muted-foreground">· 22 Bewertungen auf Google</span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="spring" delay={0.1}>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-3 md:-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-3 md:pl-4 basis-[85%] sm:basis-1/2 lg:basis-1/3">
                  <div className="bg-card border border-border rounded-xl md:rounded-2xl p-4 md:p-6 h-full flex flex-col hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                    {/* Header with Google Badge */}
                    <div className="flex items-center justify-between mb-3 md:mb-4">
                      <div className="flex items-center gap-2 md:gap-3">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold text-sm md:text-base">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground text-xs md:text-sm">{testimonial.name}</p>
                          <p className="text-[10px] md:text-xs text-muted-foreground">{testimonial.timeAgo}</p>
                        </div>
                      </div>
                      <GoogleIcon />
                    </div>

                    {/* Rating */}
                    <div className="flex gap-0.5 mb-2 md:mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-muted-foreground text-xs md:text-sm leading-relaxed flex-grow line-clamp-6 md:line-clamp-none">
                      "{testimonial.content}"
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex items-center justify-center gap-4 mt-6 md:mt-8">
              <CarouselPrevious className="static translate-y-0 bg-card border-border hover:bg-primary hover:text-primary-foreground hover:border-primary w-9 h-9 md:w-10 md:h-10" />
              <CarouselNext className="static translate-y-0 bg-card border-border hover:bg-primary hover:text-primary-foreground hover:border-primary w-9 h-9 md:w-10 md:h-10" />
            </div>
          </Carousel>
        </ScrollReveal>

        {/* Google Reviews Link */}
        <ScrollReveal delay={0.3}>
          <div className="mt-8 md:mt-12 text-center">
            <Button 
              variant="outline" 
              size="default" 
              className="group w-full sm:w-auto"
              asChild
            >
              <a 
                href="https://www.google.com/search?q=Jahn+Projektpartner+GmbH+Bewertungen" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <GoogleIcon />
                <span className="ml-2 text-sm md:text-base">Alle Bewertungen auf Google ansehen</span>
                <ExternalLink className="ml-2 h-3.5 w-3.5 md:h-4 md:w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default TestimonialsSection;
