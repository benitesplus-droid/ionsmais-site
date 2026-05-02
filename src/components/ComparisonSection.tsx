import { CheckCircle2, XCircle, Droplets, Eye, Heart, Sparkles, Wrench, DollarSign, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import piscinaCristalina from "@/assets/piscina-cristalina-comparacao.jpg";
import comparisonPoolVideo from "@/assets/comparison-pool-waterfall.mp4.asset.json";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

const WHATSAPP_URL = "https://wa.me/5548984648635?text=" + encodeURIComponent("Olá! Quero minha piscina cristalina sem cloro");

const benefits = [
  { icon: <Droplets className="w-6 h-6" />, text: "Elimina necessidade de cloro" },
  { icon: <Sparkles className="w-6 h-6" />, text: "Água cristalina e sem cheiro" },
  { icon: <Eye className="w-6 h-6" />, text: "Não irrita olhos e pele" },
  { icon: <Wrench className="w-6 h-6" />, text: "Menos manutenção" },
  { icon: <DollarSign className="w-6 h-6" />, text: "Economia a longo prazo" },
  { icon: <Heart className="w-6 h-6" />, text: "Seguro para toda a família" },
];

interface ComparisonRow {
  criteria: string;
  ionizador: string;
  cloro: string;
  salinizador: string;
  ozonio: string;
  uv: string;
}

const comparisonData: ComparisonRow[] = [
  { criteria: "Elimina cloro", ionizador: "✅ Sim", cloro: "❌ É cloro", salinizador: "❌ Gera cloro", ozonio: "⚠️ Precisa cloro", uv: "⚠️ Precisa cloro" },
  { criteria: "Água sem cheiro", ionizador: "✅ Sim", cloro: "❌ Cheiro forte", salinizador: "❌ Cheiro leve", ozonio: "✅ Sim", uv: "❌ Cloro residual" },
  { criteria: "Não irrita olhos", ionizador: "✅ Sim", cloro: "❌ Irrita", salinizador: "❌ Irrita", ozonio: "✅ Sim", uv: "❌ Cloro residual" },
  { criteria: "Baixa manutenção", ionizador: "✅ Muito baixa", cloro: "❌ Diária", salinizador: "⚠️ Média", ozonio: "⚠️ Especializada", uv: "❌ Troca frequente" },
  { criteria: "Economia", ionizador: "✅ Até 70%", cloro: "❌ Alto custo", salinizador: "⚠️ Médio", ozonio: "❌ Alto consumo", uv: "❌ Alto consumo" },
  { criteria: "Vida útil", ionizador: "✅ +20 anos", cloro: "— Contínuo", salinizador: "⚠️ 2-3 anos", ozonio: "⚠️ 3-5 anos", uv: "❌ Troca anual" },
  { criteria: "Ecológico", ionizador: "✅ 100%", cloro: "❌ Poluente", salinizador: "⚠️ Moderado", ozonio: "✅ Sim", uv: "⚠️ Moderado" },
  { criteria: "Seguro p/ família", ionizador: "✅ Totalmente", cloro: "⚠️ Riscos", salinizador: "⚠️ Cloro", ozonio: "✅ Sim", uv: "⚠️ Cloro" },
];

const ComparisonSection = () => {
  return (
    <section id="comparacao" className="section-spacing bg-section-alt">
      <div className="container">
        {/* Title */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <p className="text-caption font-semibold uppercase text-accent mb-4 tracking-wider">
              Compare e decida
            </p>
            <h2 className="font-display text-display-lg font-bold text-foreground leading-tight">
              Pare de usar cloro e tenha uma{" "}
              <span className="text-accent">piscina cristalina</span> todos os dias
            </h2>
          </div>
        </Reveal>

        {/* Hero image + benefits */}
        <Reveal delay={0.08}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Image */}
            <div className="rounded-3xl overflow-hidden shadow-premium">
              <video
                src={comparisonPoolVideo.url}
                poster={piscinaCristalina}
                autoPlay
                loop
                muted
                playsInline
                aria-label="Piscina cristalina tratada com ionizador - sem cloro"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Benefits */}
            <div className="flex flex-col justify-center">
              <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-6">
                Por que o ionizador é a melhor escolha?
              </h3>
              <ul className="space-y-4 mb-8">
                {benefits.map((b) => (
                  <li key={b.text} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                      {b.icon}
                    </div>
                    <span className="text-body text-foreground font-medium">{b.text}</span>
                  </li>
                ))}
              </ul>
              <p className="text-body-sm text-muted-foreground italic border-l-2 border-accent/30 pl-4">
                💡 Investimento inicial que se paga rapidamente com a economia de produtos e manutenção
              </p>
            </div>
          </div>
        </Reveal>

        {/* Comparison Table */}
        <Reveal delay={0.15}>
          <div className="mb-12">
            <h3 className="font-display text-xl md:text-2xl font-bold text-foreground text-center mb-8">
              Comparação completa de tecnologias
            </h3>

            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto rounded-2xl border border-border/50 shadow-premium">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-primary/5">
                    <th className="text-left p-4 font-display font-bold text-foreground">Critério</th>
                    <th className="p-4 font-display font-bold text-accent bg-accent/10 border-x border-accent/20">
                      🏆 Ionizador
                    </th>
                    <th className="p-4 font-display font-bold text-muted-foreground">Cloro</th>
                    <th className="p-4 font-display font-bold text-muted-foreground">Salinizador</th>
                    <th className="p-4 font-display font-bold text-muted-foreground">Ozônio</th>
                    <th className="p-4 font-display font-bold text-muted-foreground">UV</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, i) => (
                    <tr key={row.criteria} className={cn("border-t border-border/30", i % 2 === 0 ? "bg-card" : "bg-muted/20")}>
                      <td className="p-4 font-medium text-foreground">{row.criteria}</td>
                      <td className="p-4 text-center font-semibold text-accent bg-accent/5 border-x border-accent/20">
                        {row.ionizador}
                      </td>
                      <td className="p-4 text-center text-muted-foreground">{row.cloro}</td>
                      <td className="p-4 text-center text-muted-foreground">{row.salinizador}</td>
                      <td className="p-4 text-center text-muted-foreground">{row.ozonio}</td>
                      <td className="p-4 text-center text-muted-foreground">{row.uv}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden space-y-3">
              {comparisonData.map((row) => (
                <div key={row.criteria} className="bg-card rounded-xl border border-border/50 p-4">
                  <p className="font-display font-bold text-foreground mb-3 text-sm">{row.criteria}</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center bg-accent/5 rounded-lg px-3 py-2 border border-accent/20">
                      <span className="font-bold text-accent">🏆 Ionizador</span>
                      <span className="font-semibold text-accent">{row.ionizador}</span>
                    </div>
                    <div className="flex justify-between items-center px-3 py-1.5">
                      <span className="text-muted-foreground">Cloro</span>
                      <span className="text-muted-foreground">{row.cloro}</span>
                    </div>
                    <div className="flex justify-between items-center px-3 py-1.5">
                      <span className="text-muted-foreground">Salinizador</span>
                      <span className="text-muted-foreground">{row.salinizador}</span>
                    </div>
                    <div className="flex justify-between items-center px-3 py-1.5">
                      <span className="text-muted-foreground">Ozônio</span>
                      <span className="text-muted-foreground">{row.ozonio}</span>
                    </div>
                    <div className="flex justify-between items-center px-3 py-1.5">
                      <span className="text-muted-foreground">UV</span>
                      <span className="text-muted-foreground">{row.uv}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={0.2}>
          <div className="text-center">
            <p className="text-body text-muted-foreground mb-6">
              A escolha é clara. <span className="text-foreground font-semibold">Seu próximo passo?</span>
            </p>
            <Button variant="cta" size="lg" className="group" asChild>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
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
};

export default ComparisonSection;
