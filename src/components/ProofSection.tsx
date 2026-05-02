import Reveal from "@/components/Reveal";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const CountUp = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2200;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const items = [
  { value: 90, suffix: "%", label: "Menos uso de produtos químicos", prefix: "Até" },
  { value: 100, suffix: "%", label: "De conforto sem cheiro de cloro", prefix: "" },
  { value: 80, suffix: "%", label: "De economia no tratamento da água", prefix: "Até" },
];

const ProofSection = () => (
  <section className="section-spacing-sm bg-background">
    <div className="container">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
        {items.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.12}>
            <div className="text-center group">
              <div className="font-display text-display-xl font-bold text-gradient mb-3 tracking-tighter">
                {item.prefix && <span className="text-display-md text-muted-foreground font-normal mr-1">{item.prefix}</span>}
                <CountUp target={item.value} suffix={item.suffix} />
              </div>
              <p className="text-body-sm text-muted-foreground font-light">{item.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default ProofSection;
