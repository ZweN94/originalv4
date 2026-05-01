import nordwind from "@/assets/logos/nordwind.png";
import aurelia from "@/assets/logos/aurelia.png";
import voltrix from "@/assets/logos/voltrix.png";
import stellaron from "@/assets/logos/stellaron.png";
import kairos from "@/assets/logos/kairos.png";
import helix from "@/assets/logos/helix.png";
import monolith from "@/assets/logos/monolith.png";
import quantix from "@/assets/logos/quantix.png";
import lumencraft from "@/assets/logos/lumencraft.png";
import verdano from "@/assets/logos/verdano.png";

const logos = [
  { name: "Nordwind", src: nordwind },
  { name: "Aurelia", src: aurelia },
  { name: "Voltrix", src: voltrix },
  { name: "Stellaron", src: stellaron },
  { name: "Kairos", src: kairos },
  { name: "Helix Labs", src: helix },
  { name: "Monolith", src: monolith },
  { name: "Quantix", src: quantix },
  { name: "Lumencraft", src: lumencraft },
  { name: "Verdano", src: verdano },
];

const LogoMarquee = () => {
  const items = [...logos, ...logos];

  return (
    <section className="py-12 bg-secondary/30 border-y border-border overflow-hidden">
      <div className="container mb-4">
        <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">
          Wo wir bereits Talente platziert haben
        </p>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {items.map((logo, i) => (
            <div
              key={i}
              className="flex items-center shrink-0 transition-all duration-300 ease-out hover:scale-110 hover:drop-shadow-[0_8px_20px_hsl(var(--primary)/0.25)]"
              title={logo.name}
            >
              <img
                src={logo.src}
                alt={`${logo.name} Logo`}
                loading="lazy"
                width={512}
                height={512}
                className="h-24 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity dark:invert"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
