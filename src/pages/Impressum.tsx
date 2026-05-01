import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Impressum = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section - Impressum: Clean & Minimal */}
      <section className="relative pt-28 pb-12 md:pt-36 md:pb-16 bg-muted/50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl relative z-10">
          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
            <a href="/" className="hover:text-foreground transition-colors">Home</a>
            <span>/</span>
            <span className="text-foreground">Impressum</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Impressum
          </h1>
          <p className="text-muted-foreground mt-3">Rechtliche Angaben gemäß § 5 TMG</p>
        </div>
      </section>
      
      <main className="pb-20">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl pt-8">
          
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Angaben gemäß § 5 TMG</h2>
              <p>
                Jahn Projektpartner GmbH<br />
                Sendener Str 16A<br />
                59348 Lüdinghausen<br />
                Deutschland
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Vertreten durch</h2>
              <p>
                Angelo Jahn
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Kontakt</h2>
              <p>
                Telefon: +49 174 1964 752<br />
                E-Mail: Info@jahn-projektpartner.de<br />
                Website: www.jahn-projektpartner.de
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Umsatzsteuer-ID</h2>
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
                DE366899033
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
              <p>
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Haftungsausschluss</h2>
              <h3 className="text-xl font-medium text-foreground mb-2">Haftung für Inhalte</h3>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
              <p>
                Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-medium text-foreground mb-2">Haftung für Links</h3>
              <p>
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-medium text-foreground mb-2">Urheberrecht</h3>
              <p>
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Impressum;
