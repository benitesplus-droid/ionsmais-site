import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

interface MidPageCTAProps {
  headline: string;
  subtitle: string;
  buttonText: string;
  whatsappMessage?: string;
}

const MidPageCTA = ({ headline, subtitle, buttonText, whatsappMessage = "Olá! Quero saber mais sobre o ionizador" }: MidPageCTAProps) => (
  <section className="py-16 md:py-20 bg-accent/5 border-y border-accent/10">
    <div className="container text-center">
      <Reveal>
        <h3 className="font-display text-display-md font-bold text-foreground mb-3">
          {headline}
        </h3>
        <p className="text-body-lg text-muted-foreground font-light mb-8 max-w-lg mx-auto">
          {subtitle}
        </p>
        <Button variant="cta" size="lg" className="group" asChild>
          <a
            href={`https://wa.me/5548984648635?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} />
            {buttonText}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Button>
      </Reveal>
    </div>
  </section>
);

export default MidPageCTA;
