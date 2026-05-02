import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight, Clock, CalendarCheck, Users } from "lucide-react";
import Reveal from "@/components/Reveal";

const CTASection = () => (
  <section className="relative overflow-hidden bg-hero section-spacing">
    {/* Orbs */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="orb-2 absolute top-[20%] right-[5%] w-[500px] h-[500px] rounded-full bg-[--orb-1] blur-[120px]" />
      <div className="orb-1 absolute bottom-[10%] left-[10%] w-[400px] h-[400px] rounded-full bg-[--orb-2] blur-[100px]" />
    </div>

    {/* Grid */}
    <div
      className="absolute inset-0 opacity-[0.02]"
      style={{
        backgroundImage: "linear-gradient(hsla(0,0%,100%,0.1) 1px, transparent 1px), linear-gradient(90deg, hsla(0,0%,100%,0.1) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
      }}
    />

    <div className="container text-center relative z-10">
      <Reveal>
        <h2 className="font-display text-display-lg font-bold text-primary-foreground max-w-3xl mx-auto">
          Pare de gastar com cloro e comece a aproveitar sua piscina de verdade
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="text-body-lg text-primary-foreground/60 mt-5 max-w-lg mx-auto font-normal">
          Mais economia, mais conforto e água cristalina o ano todo. Fale com um especialista agora mesmo.
        </p>
      </Reveal>

      {/* Urgency triggers */}
      <Reveal delay={0.15}>
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8 mb-10">
          <div className="flex items-center gap-2 text-primary-foreground/60 text-body-sm">
            <Clock size={16} className="text-accent" />
            Atendimento rápido via WhatsApp
          </div>
          <div className="flex items-center gap-2 text-primary-foreground/60 text-body-sm">
            <CalendarCheck size={16} className="text-accent" />
            Agende sua instalação
          </div>
          <div className="flex items-center gap-2 text-primary-foreground/60 text-body-sm">
            <Users size={16} className="text-accent" />
            Vagas limitadas na sua região
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Button variant="cta" size="lg" className="group text-base" asChild>
            <a href="https://wa.me/5548984648635?text=Quero%20solicitar%20um%20or%C3%A7amento%20do%20ionizador" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} />
              Solicitar orçamento
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </Reveal>
    </div>
  </section>
);

export default CTASection;
