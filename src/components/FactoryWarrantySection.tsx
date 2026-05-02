import Reveal from "@/components/Reveal";
import { Shield } from "lucide-react";

const FactoryWarrantySection = () => (
  <section className="py-12 md:py-16 bg-background">
    <div className="container max-w-4xl">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl p-8 md:p-10 flex items-center gap-6 md:gap-8"
          style={{
            background: "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)",
          }}
        >
          {/* Decorative orbs */}
          <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-white/8 blur-2xl pointer-events-none" />

          {/* Shield icon */}
          <div className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
            <Shield className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0 relative z-10">
            <h3 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1">
              Garantia de Fábrica
            </h3>
            <p className="text-white/80 text-sm md:text-base font-light">
              Proteção completa para seu investimento
            </p>
          </div>

          {/* Badge */}
          <div className="shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex flex-col items-center justify-center">
            <span className="font-display text-2xl md:text-3xl font-bold text-white leading-none">18</span>
            <span className="text-white/90 text-[10px] md:text-xs font-semibold uppercase tracking-wider mt-0.5">
              Meses
            </span>
          </div>
        </div>
      </Reveal>

    </div>
  </section>
);

export default FactoryWarrantySection;
