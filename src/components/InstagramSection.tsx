import { Instagram, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import { motion } from "framer-motion";

import img1 from "@/assets/instagram-pool-1.jpg";
import img2 from "@/assets/instagram-pool-2.jpg";
import img3 from "@/assets/instagram-pool-3.jpg";
import img4 from "@/assets/instagram-pool-4.jpg";
import img5 from "@/assets/instagram-pool-5.jpg";
import img6 from "@/assets/instagram-pool-6.jpg";

const posts = [
  { src: img1, caption: "Água cristalina o ano inteiro 💎" },
  { src: img2, caption: "Antes e depois: o poder da ionização 🔬" },
  { src: img3, caption: "Tecnologia de ponta 🚀" },
  { src: img4, caption: "Diversão sem química pesada 👨‍👩‍👧‍👦" },
  { src: img5, caption: "Projetos que inspiram ✨" },
  { src: img6, caption: "Instalação profissional 🔧" },
];

const INSTAGRAM_URL = "https://instagram.com/ionsmais";

const InstagramSection = () => (
  <section className="section-spacing bg-background overflow-hidden">
    <div className="container">
      <Reveal>
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#f09433] via-[#e6683c] to-[#bc1888] text-white px-4 py-1.5 rounded-full text-caption font-semibold uppercase mb-4">
            <Instagram size={14} />
            Instagram
          </div>
          <h2 className="font-display text-display-lg font-bold text-foreground mb-4">
            Siga a IONSMAIS no Instagram
          </h2>
          <p className="text-body-lg text-muted-foreground font-light max-w-lg mx-auto">
            Dicas, resultados reais e bastidores. Confira nosso conteúdo e veja a ionização em ação.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-4xl mx-auto">
        {posts.map((post, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-square rounded-2xl overflow-hidden"
            >
              <img
                src={post.src}
                alt={post.caption}
                loading="lazy"
                width={640}
                height={640}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-4">
                <p className="text-white text-sm font-medium text-center leading-snug">
                  {post.caption}
                </p>
              </div>
              {/* Instagram icon */}
              <motion.div
                className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                whileHover={{ scale: 1.1 }}
              >
                <Instagram size={14} className="text-[#e6683c]" />
              </motion.div>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="text-center mt-10">
          <Button variant="cta" size="lg" className="group" asChild>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <Instagram size={16} />
              Seguir @ionsmais
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </Reveal>
    </div>
  </section>
);

export default InstagramSection;
