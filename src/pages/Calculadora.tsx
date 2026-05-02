import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { motion } from "framer-motion";
import { Calculator, Droplets, Lightbulb, Square, Circle, Hexagon, Pentagon } from "lucide-react";

type PoolShape = "retangular" | "circular" | "oval" | "redonda";

const shapes: { id: PoolShape; label: string; icon: typeof Square }[] = [
  { id: "retangular", label: "Retangular", icon: Square },
  { id: "circular", label: "Circular", icon: Circle },
  { id: "oval", label: "Oval", icon: Hexagon },
  { id: "redonda", label: "Redonda (Fibra)", icon: Pentagon },
];

function calcVolume(shape: PoolShape, dims: { comp: number; larg: number; prof: number; diametro: number; diaMaior: number; diaMenor: number }) {
  const { comp, larg, prof, diametro, diaMaior, diaMenor } = dims;
  switch (shape) {
    case "retangular":
      return comp * larg * prof * 1000;
    case "circular":
      return Math.PI * Math.pow(diametro / 2, 2) * prof * 1000;
    case "oval":
      return Math.PI * (diaMaior / 2) * (diaMenor / 2) * prof * 1000;
    case "redonda":
      return Math.PI * Math.pow(diametro / 2, 2) * prof * 1000 * 0.85;
    default:
      return 0;
  }
}

const Calculadora = () => {
  const [shape, setShape] = useState<PoolShape>("retangular");
  const [dims, setDims] = useState({ comp: 0, larg: 0, prof: 0, diametro: 0, diaMaior: 0, diaMenor: 0 });

  const volume = calcVolume(shape, dims);

  const updateDim = (key: string, value: string) => {
    const num = parseFloat(value) || 0;
    setDims((prev) => ({ ...prev, [key]: num }));
  };

  const renderInputs = () => {
    switch (shape) {
      case "retangular":
        return (
          <>
            <DimInput label="Comprimento (m)" value={dims.comp} onChange={(v) => updateDim("comp", v)} />
            <DimInput label="Largura (m)" value={dims.larg} onChange={(v) => updateDim("larg", v)} />
            <DimInput label="Profundidade (m)" value={dims.prof} onChange={(v) => updateDim("prof", v)} />
          </>
        );
      case "circular":
      case "redonda":
        return (
          <>
            <DimInput label="Diâmetro (m)" value={dims.diametro} onChange={(v) => updateDim("diametro", v)} />
            <DimInput label="Profundidade (m)" value={dims.prof} onChange={(v) => updateDim("prof", v)} />
          </>
        );
      case "oval":
        return (
          <>
            <DimInput label="Diâmetro Maior (m)" value={dims.diaMaior} onChange={(v) => updateDim("diaMaior", v)} />
            <DimInput label="Diâmetro Menor (m)" value={dims.diaMenor} onChange={(v) => updateDim("diaMenor", v)} />
            <DimInput label="Profundidade (m)" value={dims.prof} onChange={(v) => updateDim("prof", v)} />
          </>
        );
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-32 pb-20">
        <div className="container max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 mb-6">
              <Calculator className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-display">
              Calculadora de Litragem
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Calcule o volume da sua piscina em litros para dimensionar corretamente seu ionizador
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-[1fr_340px] gap-8">
            {/* Calculator Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-3xl border border-border p-6 md:p-8 shadow-sm"
            >
              {/* Shape Selection */}
              <h2 className="text-xl font-semibold text-foreground mb-5">Selecione o Formato da Piscina</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {shapes.map((s) => {
                  const Icon = s.icon;
                  const active = shape === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setShape(s.id)}
                      className={`flex flex-col items-center gap-2.5 p-5 rounded-2xl border-2 transition-all duration-300 ${
                        active
                          ? "border-accent bg-accent/10 text-accent shadow-md"
                          : "border-border bg-card text-muted-foreground hover:border-accent/40 hover:bg-accent/5"
                      }`}
                    >
                      <Icon className={`w-10 h-10 ${active ? "text-accent" : "text-muted-foreground"}`} strokeWidth={1.5} />
                      <span className={`text-sm font-medium ${active ? "text-accent" : "text-foreground"}`}>{s.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dimension Inputs */}
              <h2 className="text-xl font-semibold text-foreground mb-5">Insira as Dimensões (em metros)</h2>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {renderInputs()}
              </div>

              {/* Tip */}
              <div className="bg-accent/5 border border-accent/15 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground text-sm mb-1">Dica: Como medir</p>
                    <p className="text-muted-foreground text-sm">
                      Meça o <strong className="text-foreground">comprimento</strong>, a <strong className="text-foreground">largura</strong> e a <strong className="text-foreground">profundidade</strong> da piscina em metros.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Result Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col gap-6"
            >
              {/* Volume Card */}
              <div className="bg-card rounded-3xl border border-border overflow-hidden shadow-sm">
                <div className="h-1.5 bg-accent w-full" />
                <div className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-4">
                    <Droplets className="w-7 h-7 text-accent" />
                  </div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Volume Total</p>
                  <motion.p
                    key={volume}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-5xl font-bold text-foreground mb-1"
                  >
                    {volume > 0 ? Math.round(volume).toLocaleString("pt-BR") : "0"}
                  </motion.p>
                  <p className="text-muted-foreground text-lg">Litros</p>
                </div>
              </div>

              {/* Benefits Card */}
              <div className="bg-card rounded-3xl border border-border p-6 shadow-sm">
                <h3 className="font-semibold text-foreground mb-4">Por que calcular?</h3>
                <ul className="space-y-3">
                  {[
                    "Dimensionar o ionizador adequado",
                    "Calcular dosagem correta de produtos",
                    "Estimar economia com precisão",
                    "Otimizar eficiência do tratamento",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              {volume > 0 && (
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  href={`https://wa.me/5548984648635?text=${encodeURIComponent(`Olá! Minha piscina tem ${Math.round(volume).toLocaleString("pt-BR")} litros. Gostaria de saber qual ionizador é ideal.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-13 px-8 py-3.5 text-[15px] bg-cta-gradient text-accent-foreground shadow-glow hover:shadow-[0_12px_40px_-4px_hsla(172,55%,42%,0.5)] hover:translate-y-[-1px] active:translate-y-[0px] font-semibold rounded-full transition-all duration-300 text-center"
                >
                  Consultar Ionizador Ideal
                </motion.a>
              )}
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

const DimInput = ({ label, value, onChange }: { label: string; value: number; onChange: (v: string) => void }) => (
  <div>
    <label className="block text-sm font-medium text-foreground mb-2">{label}</label>
    <input
      type="number"
      step="0.1"
      min="0"
      value={value || ""}
      placeholder="0.0"
      onChange={(e) => onChange(e.target.value)}
      className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 transition-all"
    />
  </div>
);

export default Calculadora;
