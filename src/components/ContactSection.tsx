import { useState } from "react";
import { MapPin, Phone, Mail, Send, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

import contactPerson from "@/assets/contact-person.png";
import ScrollReveal from "@/components/ScrollReveal";
import ParallaxBlob from "@/components/ParallaxBlob";
import { z } from "zod";

// Validation schema for contact form
const contactSchema = z.object({
  name: z.string().min(2, "Name muss mindestens 2 Zeichen haben").max(100, "Name ist zu lang"),
  email: z.string().email("Ungültige E-Mail-Adresse").max(254, "E-Mail ist zu lang"),
  company: z.string().max(200, "Firmenname ist zu lang").optional(),
  message: z.string().min(10, "Nachricht muss mindestens 10 Zeichen haben").max(5000, "Nachricht ist zu lang"),
  consent: z.literal(true, { errorMap: () => ({ message: "Bitte stimmen Sie der Datenschutzerklärung zu" }) }),
});

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    consent: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    const validationResult = contactSchema.safeParse(formData);
    if (!validationResult.success) {
      const firstError = validationResult.error.errors[0];
      toast({
        title: "Validierungsfehler",
        description: firstError.message,
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([{
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          company: formData.company?.trim() || null,
          message: formData.message.trim(),
        }]);

      if (error) throw error;

      toast({
        title: "Nachricht gesendet",
        description: "Vielen Dank für Ihre Nachricht. Wir melden uns zeitnah bei Ihnen.",
      });
      setFormData({ name: "", email: "", company: "", message: "", consent: false });
    } catch (error) {
      if (import.meta.env.DEV) console.error('Contact form submission error:', error);
      toast({
        title: "Fehler",
        description: "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <section id="kontakt" className="py-16 md:py-32 relative overflow-hidden">
      {/* Parallax Background */}
      <div className="absolute inset-0 bg-gradient-to-tl from-primary/8 via-transparent to-accent/8 pointer-events-none" />
      <ParallaxBlob speed={90} className="absolute bottom-0 right-0 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <ParallaxBlob speed={-60} className="absolute top-1/3 -left-10 md:-left-20 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-accent/8 rounded-full blur-3xl pointer-events-none" />
      
      
      <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16">
          {/* Left Content */}
          <ScrollReveal direction="left" variant="slide">
            <span className="text-xs md:text-sm font-medium text-accent tracking-widest uppercase mb-2 md:mb-4 block">
              Kontakt
            </span>
            <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-semibold mb-4 md:mb-6 text-foreground">
              Lassen Sie uns sprechen
            </h2>
            <p className="text-muted-foreground text-sm md:text-lg mb-6 md:mb-8">
              Haben Sie Fragen oder möchten Sie mehr über unsere Dienstleistungen
              erfahren? Wir freuen uns auf Ihre Nachricht.
            </p>

            {/* Contact Card */}
            <div className="flex items-center gap-3 md:gap-4 bg-card border border-border rounded-lg md:rounded-xl p-3 md:p-4 mb-6 md:mb-8 group hover:border-primary/30 hover:shadow-lg transition-all duration-300">
              <img 
                src={contactPerson} 
                alt="Ihr Ansprechpartner" 
                className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover border-2 border-primary/20 flex-shrink-0"
              />
              <div>
                <p className="font-medium text-foreground text-sm md:text-base">Persönliche Beratung</p>
                <p className="text-xs md:text-sm text-muted-foreground">Wir beraten Sie gerne individuell</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4 md:space-y-6">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground text-sm md:text-base mb-0.5 md:mb-1">Adresse</h4>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    Sendener Str 16A<br />
                    59348 Lüdinghausen
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground text-sm md:text-base mb-0.5 md:mb-1">Telefon</h4>
                  <a
                    href="tel:01741964752"
                    className="text-xs md:text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    0174 1964 752
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground text-sm md:text-base mb-0.5 md:mb-1">E-Mail</h4>
                  <button
                    onClick={() => window.location.href = "mailto:info@jahn-projektpartner.de"}
                    className="text-xs md:text-sm text-muted-foreground hover:text-accent transition-colors break-all text-left"
                  >
                    info@jahn-projektpartner.de
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal direction="right" delay={0.15} variant="scale">
            <div className="bg-card border border-border rounded-xl md:rounded-2xl p-5 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors text-foreground text-sm md:text-base"
                      placeholder="Ihr Name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2"
                    >
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors text-foreground text-sm md:text-base"
                      placeholder="ihre@email.de"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2"
                  >
                    Unternehmen
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors text-foreground text-sm md:text-base"
                    placeholder="Ihr Unternehmen"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2"
                  >
                    Nachricht *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors resize-none text-foreground text-sm md:text-base"
                    placeholder="Wie können wir Ihnen helfen?"
                  />
                </div>

                <div className="flex items-start gap-2 md:gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    required
                    checked={formData.consent}
                    onChange={handleChange}
                    className="mt-0.5 md:mt-1 w-4 h-4 rounded border-border text-accent focus:ring-accent/50"
                  />
                  <label htmlFor="consent" className="text-xs md:text-sm text-muted-foreground">
                    Ich stimme der Verarbeitung meiner Daten gemäß der
                    Datenschutzerklärung zu. *
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin md:w-[18px] md:h-[18px]" />
                      Wird gesendet...
                    </>
                  ) : (
                    <>
                      Nachricht senden
                      <Send size={16} className="md:w-[18px] md:h-[18px]" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
