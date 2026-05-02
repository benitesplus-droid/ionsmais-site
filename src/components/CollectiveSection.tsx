import { Dumbbell, Stethoscope, Building2, Hotel, Trophy } from "lucide-react";
import Reveal from "@/components/Reveal";

const segments = [
  { icon: Dumbbell, label: "Academias", desc: "Uso intenso e alta rotatividade" },
  { icon: Stethoscope, label: "Clínicas", desc: "Hidroterapia e fisioterapia" },
  { icon: Building2, label: "Condomínios", desc: "Áreas de lazer coletivas" },
  { icon: Hotel, label: "Hotéis", desc: "Experiência premium" },
  { icon: Trophy, label: "Clubes", desc: "Grandes volumes de água" },
];

const CollectiveSection = () => (
  <section id="coletivas" className="section-spacing bg-background">
    <div className="container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        {/* Left - Copy */}
        <Reveal direction="left">
          <div>
            <p className="text-caption font-semibold uppercase text-accent mb-4">Piscinas Coletivas</p>
            <h2 className="font-display text-display-lg font-bold text-foreground mb-6">
              Solução ideal para uso profissional
            </h2>
            <p className="text-body-lg text-muted-foreground font-light leading-relaxed mb-8">
              O ionizador IONSMAIS é perfeito para negócios que buscam reduzir custos operacionais e oferecer uma experiência superior aos seus usuários.
            </p>
            <div className="inline-flex items-center gap-3 text-body-sm text-accent font-medium">
              <span className="w-10 h-px bg-accent" />
              Atendemos todo o Brasil
            </div>
          </div>
        </Reveal>

        {/* Right - Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
          {segments.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} direction="right">
              <div className="group bg-section-alt rounded-2xl p-5 text-center hover:bg-card hover:shadow-premium hover:-translate-y-0.5 transition-all duration-500 cursor-default border border-transparent hover:border-border/50">
                <div className="w-11 h-11 rounded-xl bg-accent/8 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/14 group-hover:scale-105 transition-all duration-500">
                  <s.icon className="text-accent" size={20} strokeWidth={1.5} />
                </div>
                <span className="font-display text-sm font-semibold text-foreground block mb-0.5">{s.label}</span>
                <span className="text-muted-foreground text-xs font-light">{s.desc}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default CollectiveSection;
