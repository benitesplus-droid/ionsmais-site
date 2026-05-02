import Reveal from "@/components/Reveal";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

const guaranteeItems = [
  { title: "Risco Zero", desc: "Experimente sem medo, com total segurança" },
  { title: "100% Garantido", desc: "6 meses para comprovar a eficácia" },
  { title: "Devolução Garantida", desc: "Seu dinheiro de volta, sem burocracias" },
];

const GuaranteeSection = () => (
  <section className="section-spacing bg-section-alt">
    <div className="container max-w-3xl text-center">
      <Reveal>
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/15 mb-6">
          <ShieldCheck className="w-10 h-10 text-accent" />
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <h2 className="font-display text-display-md font-bold text-foreground mb-4">
          Garantia de Satisfação
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <span className="inline-block bg-accent text-accent-foreground font-bold text-lg px-6 py-2 rounded-full mb-6">
          6 MESES
        </span>
      </Reveal>

      <Reveal delay={0.15}>
        <p className="text-body-lg text-muted-foreground mb-10">
          A <strong className="text-accent">IONSMAIS garante a eficácia do ionizador</strong>. Se você não
          estiver satisfeito em até 6 meses,{" "}
          <strong className="text-foreground">devolvemos seu dinheiro de volta</strong>!
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        {guaranteeItems.map((item, i) => (
          <Reveal key={item.title} delay={0.15 + i * 0.08}>
            <div className="bg-card rounded-2xl p-6 shadow-premium text-center">
              <CheckCircle2 className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-display font-bold text-foreground mb-1">{item.title}</h3>
              <p className="text-body-sm text-muted-foreground">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.4}>
        <div className="bg-accent/8 border border-accent/20 rounded-2xl p-6">
          <p className="text-body-sm text-muted-foreground">
            💡 <strong className="text-foreground">Por que fazemos isso?</strong> Porque temos total confiança
            na tecnologia IONSMAIS. 100% dos nossos clientes ficam completamente satisfeitos e recomendam!
          </p>
        </div>
      </Reveal>
    </div>
  </section>
);

export default GuaranteeSection;
