import { Zap, FlaskConical, Droplets, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";

const steps = [
  {
    icon: Zap,
    num: "01",
    title: "Ionização elimina bactérias",
    desc: "O ionizador libera íons de cobre e prata na água, que destroem algas, bactérias e microorganismos de forma natural — sem precisar de cloro.",
  },
  {
    icon: FlaskConical,
    num: "02",
    title: "Peróxido oxida sujeiras",
    desc: "O peróxido de hidrogênio atua como oxidante, decompondo resíduos orgânicos e mantendo a água transparente e livre de impurezas.",
  },
  {
    icon: Droplets,
    num: "03",
    title: "Água limpa sem cloro",
    desc: "A combinação de ionização + peróxido mantém sua piscina cristalina 24 horas por dia, sem cheiro, sem irritação e com muito menos manutenção.",
  },
];

const HowItWorksSection = () => (
  <section id="como-funciona" className="section-spacing bg-background">
    <div className="container">
      <Reveal>
        <div className="text-center max-w-xl mx-auto mb-16 md:mb-24">
          <p className="text-caption font-semibold uppercase text-accent mb-4">Como funciona</p>
          <h2 className="font-display text-display-lg font-bold text-foreground">
            Simples de entender, poderoso no resultado
          </h2>
          <p className="text-body-lg text-muted-foreground font-light mt-4">
            Três etapas para uma piscina sem cloro
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12 relative">
        {/* Connecting line */}
        <div className="hidden md:block absolute top-20 left-[22%] right-[22%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        {steps.map((s, i) => (
          <Reveal key={s.num} delay={i * 0.15}>
            <div className="text-center relative">
              <div className="relative inline-flex mb-8">
                <div className="w-24 h-24 rounded-3xl bg-section-alt flex items-center justify-center">
                  <s.icon className="text-accent" size={28} strokeWidth={1.5} />
                </div>
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground text-xs font-bold font-display flex items-center justify-center shadow-glow">
                  {s.num}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3 tracking-tight">{s.title}</h3>
              <p className="text-body-sm text-muted-foreground font-light max-w-[300px] mx-auto leading-relaxed">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* CTA */}
      <Reveal delay={0.4}>
        <div className="mt-16 text-center">
          <Button variant="cta" size="lg" className="group" asChild>
            <a href="https://wa.me/5548984648635?text=Quero%20entender%20melhor%20como%20funciona%20o%20ionizador" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} />
              Falar com especialista
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </Reveal>
    </div>
  </section>
);

export default HowItWorksSection;
