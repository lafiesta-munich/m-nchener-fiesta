import { Button } from "@/components/ui/button";
import { Calendar, Clock, PartyPopper } from "lucide-react";
import silvesterVideo from "@/assets/silvester-2026.mp4";
import silvesterPoster from "@/assets/silvester-2026.jpg";

const SilvesterSection = () => {
  return (
    <section id="silvester" className="py-20 bg-white">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video */}
          <video
            src={silvesterVideo}
            poster={silvesterPoster}
            aria-label="Feuerwerk mit den Eckdaten der Silvester Night: 31.12.2026, 11:30 bis 06:00 Uhr"
            className="rounded-2xl shadow-2xl w-full max-w-md mx-auto aspect-[3/4] object-cover"
            autoPlay
            loop
            muted
            playsInline
          />

          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <PartyPopper className="h-5 w-5 text-primary" />
              <p className="text-primary font-semibold tracking-widest uppercase text-sm">
                Silvester Night
              </p>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              La Fiesta feiert
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Feiert mit uns gemeinsam eine unvergessliche Silvesternacht voller
              guter Stimmung, Musik, leckerem Essen und ausgelassener
              Partystimmung ins Neujahr 2027.
            </p>

            <div className="space-y-4 mb-8 p-5 rounded-xl border border-border bg-background text-foreground text-lg sm:text-xl font-semibold">
              <p className="flex items-center gap-3">
                <Calendar className="h-5 w-5 shrink-0 text-primary" />
                Donnerstag, 31.12.2026
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-primary" />
                11:30 Uhr bis 06:00 Uhr morgens
              </p>
            </div>

            <p className="text-muted-foreground text-lg mb-2">
              Wir freuen uns auf euch und eine fantastische Silvesternacht!
            </p>
            <p className="text-foreground font-semibold text-lg mb-8">
              Euer La Fiesta Team
            </p>

            <Button asChild size="lg" className="rounded-full shadow-lg">
              <a
                href="https://wa.me/4917665534350?text=Hallo%2C%20ich%20m%C3%B6chte%20gerne%20einen%20Tisch%20f%C3%BCr%20Silvester%20reservieren."
                target="_blank"
                rel="noopener noreferrer"
              >
                Jetzt Tisch reservieren
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SilvesterSection;
