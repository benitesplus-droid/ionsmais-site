import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Shield, Clock, Zap } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.25]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const fadeY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section ref={sectionRef} id="inicio" className="relative min-h-[100dvh] flex items-center overflow-hidden bg-hero">
      {/* Background media */}
      <motion.div className="absolute inset-0 bg-hero" style={{ y: bgY, scale: bgScale }}>
        <video
          src="/videos/hero-pool.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Piscina cristalina tratada com ionizador IONSMAIS - sem cloro"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Animated orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb-1 absolute top-[15%] right-[10%] w-[500px] h-[500px] rounded-full bg-[--orb-1] blur-[120px]" />
        <div className="orb-2 absolute bottom-[10%] left-[5%] w-[600px] h-[600px] rounded-full bg-[--orb-2] blur-[140px]" />
      </div>

      {/* Content */}
      <motion.div
        className="container relative z-10 pt-32 pb-20 md:pt-36 md:pb-28"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="font-display text-display-xl font-bold text-primary-foreground"
          >
            Pare com o cloro na sua piscina
<span className="text-gradient-hero"> SEM CLORO</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-body-lg text-primary-foreground/80 max-w-2xl mx-auto font-normal leading-relaxed"
          >
            O ionizador IONSMAIS + peróxido elimina bactérias e oxida sujeiras,
            mantendo sua água <strong className="text-primary-foreground">limpa, saudável e econômica</strong> — sem o desconforto do cloro.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="flex flex-col sm:flex-row gap-3 justify-center pt-4"
          >
            <Button variant="cta" size="lg" className="group text-base" asChild>
              <a href="https://wa.me/5548984648635?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20o%20ionizador%20IONSMAIS" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} />
                Falar no WhatsApp agora
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="#comparacao">Comparar Tecnologias</a>
            </Button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-wrap items-center justify-center gap-6 pt-2"
          >
            <div className="flex items-center gap-2 text-primary-foreground/50 text-caption uppercase">
              <Clock size={14} className="text-accent" />
              Resposta em minutos
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/50 text-caption uppercase">
              <Shield size={14} className="text-accent" />
              Garantia de 6 meses
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/50 text-caption uppercase">
              <Zap size={14} className="text-accent" />
              Instalação rápida
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom gradient */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent"
        style={{ y: fadeY }}
      />
    </section>
  );
};

export default HeroSection;
