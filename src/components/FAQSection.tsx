import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import iconGear from "@/assets/icon-gear.png";
import ScrollReveal from "@/components/ScrollReveal";
import ParallaxBlob from "@/components/ParallaxBlob";

const faqs = [
  {
    question: "Was kosten Ihre Leistungen für Unternehmen?",
    answer:
      "Unsere Dienstleistung bietet Ihnen eine faire Regelung. Das bedeutet, dass Sie als Unternehmen erst dann für unsere Dienstleistung bezahlen, wenn der von uns vermittelte Kandidat erfolgreich bei Ihnen antritt. Somit entstehen für Sie erst Kosten, wenn der gewünschte Erfolg erzielt wurde.",
  },
  {
    question: "Wer sind die Kunden von Jahn Projektpartner?",
    answer:
      "Unsere Kunden sind renommierte Unternehmen die aktiv die Energiewende umsetzen.",
  },
  {
    question: "Auf welche Geschäftsfelder ist Jahn Projektpartner spezialisiert?",
    answer:
      "Wir sind spezialisiert auf Energieerzeugung (Solar, Wind, Wasser, Biomasse, Geothermie), Energieverteilung (Freileitungsbau, Schaltanlagen, Umspannwerke) und Energiespeicherung (Großbatteriesysteme, Netzstabilität).",
  },
  {
    question: "Was macht Jahn Projektpartner?",
    answer:
      "Jahn Projektpartner ist ein Rekrutierungsunternehmen für hoch qualifizierte Fach- und Führungskräfte im Bereich der Energiewende. Die Leistung umfasst die Direktvermittlung.",
  },
  {
    question: "Für welche Branchen arbeitet Jahn Projektpartner?",
    answer:
      "Jahn Projektpartner bietet spezialisierte Personaldienstleistungen für den Energiesektor.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-16 md:py-32 bg-gradient-to-br from-secondary/30 via-primary/5 to-secondary/30 relative overflow-hidden scroll-mt-24">
      
      {/* Decorative Gear Icon */}
      <img src={iconGear} alt="" className="absolute -left-4 bottom-20 w-16 md:w-24 h-16 md:h-24 opacity-5 pointer-events-none" />
      
      {/* Parallax Color Blobs */}
      <ParallaxBlob speed={60} className="absolute top-10 -right-10 md:top-20 md:-right-20 w-[200px] md:w-[350px] h-[200px] md:h-[350px] bg-primary/8 rounded-full blur-3xl pointer-events-none" />
      <ParallaxBlob speed={-70} className="absolute bottom-10 -left-10 md:bottom-20 md:-left-20 w-[150px] md:w-[300px] h-[150px] md:h-[300px] bg-accent/8 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16">
          {/* Left Content */}
          <ScrollReveal direction="left" variant="slide">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <span className="text-xs md:text-sm font-medium text-accent tracking-widest uppercase mb-2 md:mb-4 block">
                FAQ
              </span>
              <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold mb-4 md:mb-6 text-foreground">
                Häufig gestellte Fragen
              </h2>
              <p className="text-muted-foreground text-sm md:text-lg">
                Hier finden Sie Antworten auf die wichtigsten Fragen zu unseren
                Dienstleistungen.
              </p>
            </div>
          </ScrollReveal>

          {/* FAQ Accordion */}
          <div>
            <Accordion type="single" collapsible className="space-y-3 md:space-y-4">
              {faqs.map((faq, index) => (
                <ScrollReveal key={index} delay={index * 0.08} direction="right" variant="spring">
                  <AccordionItem
                    value={`item-${index}`}
                    className="bg-card border border-border rounded-lg md:rounded-xl px-4 md:px-6 data-[state=open]:border-accent/30 transition-all duration-300 hover:border-accent/50 hover:bg-accent/5 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-0.5 hover:scale-[1.01]"
                  >
                    <AccordionTrigger className="text-left font-display font-medium text-sm md:text-lg py-4 md:py-6 hover:no-underline text-foreground transition-colors duration-300 hover:text-accent">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm md:text-base text-muted-foreground pb-4 md:pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </ScrollReveal>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
