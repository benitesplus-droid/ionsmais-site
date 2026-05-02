import { Check } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "@/components/Reveal";

import poolBefore from "@/assets/pool-after.jpg";
import poolAfter from "@/assets/pool-before.jpg";

const benefits = [
  "Água mais limpa e cristalina",
  "Menor uso de produtos químicos",
  "Mais conforto para pele e olhos",
  "Redução de odores fortes",
  "Manutenção mais prática",
];

const ImageCard = ({
  src,
  alt,
  label,
  tag,
  tagColor,
}: {
  src: string;
  alt: string;
  label: string;
  tag: string;
  tagColor: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <div ref={ref} className="flex flex-col gap-4">
      <div className="relative rounded-2xl overflow-hidden shadow-premium group">
        <span
          className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-caption font-semibold uppercase text-white ${tagColor}`}
        >
          {tag}
        </span>
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          width={960}
          height={640}
          className="w-full aspect-[3/2] object-cover"
          style={{ y }}
        />
      </div>
      <p className="text-body-sm text-muted-foreground font-light leading-relaxed text-center px-2">
        {label}
      </p>
    </div>
  );
};

const BeforeAfterSection = () => (
  <section className="section-spacing bg-background">
    <div className="container">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <p className="text-caption font-semibold uppercase text-accent mb-4">
            Antes &amp; Depois
          </p>
          <h2 className="font-display text-display-lg font-bold text-foreground mb-5">
            Veja a diferença na qualidade da água
          </h2>
          <p className="text-body-lg text-muted-foreground font-light">
            Com o ionizador IONSMAIS, sua piscina pode sair de um estado turvo e
            desagradável para uma água limpa, cristalina e muito mais
            confortável.
          </p>
        </div>
      </Reveal>

      {/* Before / After grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
        <Reveal delay={0.05} direction="left">
          <ImageCard
            src={poolBefore}
            alt="Piscina antes do tratamento com ionizador — água esverdeada e turva"
            label="Antes: água com aspecto sujo, desequilibrado e pouco convidativo"
            tag="Antes"
            tagColor="bg-destructive"
          />
        </Reveal>

        <Reveal delay={0.15} direction="right">
          <ImageCard
            src={poolAfter}
            alt="Piscina depois do tratamento com ionizador IONSMAIS — água cristalina"
            label="Depois: água limpa, equilibrada e visualmente muito mais agradável"
            tag="Depois"
            tagColor="bg-accent"
          />
        </Reveal>
      </div>

      {/* Supporting text + benefits */}
      <Reveal delay={0.2}>
        <div className="max-w-3xl mx-auto mt-16 md:mt-20 text-center">
          <p className="text-body-lg text-muted-foreground font-light mb-10 leading-relaxed">
            O ionizador IONSMAIS auxilia no tratamento da água, contribuindo
            para uma piscina mais limpa, equilibrada e confortável para o uso no
            dia a dia. Com menor necessidade de produtos químicos, você ganha
            mais economia, praticidade e qualidade na experiência.
          </p>

          <div className="inline-flex flex-col items-start gap-3">
            {benefits.map((b, i) => (
              <Reveal key={b} delay={0.25 + i * 0.06}>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Check size={14} className="text-accent" strokeWidth={2.5} />
                  </div>
                  <span className="text-body-sm font-medium text-foreground">
                    {b}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default BeforeAfterSection;
