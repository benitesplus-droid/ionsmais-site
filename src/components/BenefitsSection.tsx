import { Droplets, Eye, Heart, Sparkles, Wrench, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const benefits = [
  { icon: Droplets, title: "Sem cloro na piscina", desc: "Eliminamos até 90% do cloro. Água pura e saudável para toda a família." },
  { icon: Eye, title: "Não arde os olhos", desc: "Chega de olhos vermelhos e irritados depois de nadar. Conforto total." },
  { icon: Heart, title: "Não agride a pele", desc: "Sem ressecamento, coceira ou alergias. Seguro para crianças e idosos." },
  { icon: Sparkles, title: "Água mais cristalina", desc: "Visual impressionante, água transparente e convidativa o ano todo." },
  { icon: Wrench, title: "Menos manutenção", desc: "Sistema automático 24h. Menos trabalho e mais tempo para aproveitar." },
  { icon: DollarSign, title: "Economia a longo prazo", desc: "Reduza até R$ 2.880/ano em gastos com produtos químicos." },
];

const BenefitsSection = () => (
  <section id="beneficios" className="section-spacing bg-section-alt">
    <div className="container">
      <Reveal>
        <div className="text-center max-w-xl mx-auto mb-16 md:mb-24">
          <p className="text-caption font-semibold uppercase text-accent mb-4">Benefícios</p>
          <h2 className="font-display text-display-lg font-bold text-foreground">
            Por que trocar o cloro pelo ionizador?
          </h2>
          <p className="text-body-lg text-muted-foreground font-light mt-4">
            Descubra como o IONSMAIS transforma sua experiência com a piscina
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {benefits.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.06}>
            <div className="group bg-card rounded-2xl border border-border/50 p-8 md:p-9 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-500 cursor-default h-full">
              <div className="w-11 h-11 rounded-xl bg-accent/8 flex items-center justify-center mb-6 group-hover:bg-accent/14 group-hover:scale-105 transition-all duration-500">
                <b.icon className="text-accent" size={20} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2.5 tracking-tight">{b.title}</h3>
              <p className="text-body-sm text-muted-foreground font-light leading-relaxed">{b.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* CTA after benefits */}
      <Reveal delay={0.4}>
        <div className="mt-16 text-center">
          <Button variant="cta" size="lg" className="group" asChild>
            <a href="https://wa.me/5548984648635?text=Quero%20saber%20mais%20sobre%20o%20ionizador" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} />
              Quero minha piscina assim
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </Reveal>
    </div>
  </section>
);

export default BenefitsSection;
