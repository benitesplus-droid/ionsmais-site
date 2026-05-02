import { Star, Quote, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";

const testimonials = [
  {
    text: "Excelente atendimento e serviço de qualidade! A equipe é muito atenciosa, prestativa e explica tudo com clareza. É organizado e confiável, e os produtos realmente fazem diferença na piscina. Recomendo demais!",
    name: "Julio Cesar Martins",
    city: "Florianópolis, SC",
    avatar: "J",
    stars: 5,
    time: "Cliente há 8 meses",
  },
  {
    text: "Estamos trabalhando com ionizador, resultado muito bom! O cliente ficou muito satisfeito, tenho o antes e depois — é uma maravilha.",
    name: "Mario Cesar Lemes",
    city: "Palhoça, SC",
    avatar: "M",
    stars: 5,
    time: "Cliente há 6 meses",
  },
  {
    text: "Trabalho realizado com excelência. Melhorou muito o aspecto e a qualidade da água da minha piscina.",
    name: "Reinaldo Holanda",
    city: "São José, SC",
    avatar: "R",
    stars: 5,
    time: "Cliente há 4 meses",
  },
  {
    text: "Simplesmente sensacional, se soubesse que existia esse produto, já tinha pego anos antes. Minha piscina sempre limpa, sem muito esforço e principalmente saudável. Super recomendo.",
    name: "Ewerton Freitas",
    city: "Biguaçu, SC",
    avatar: "E",
    stars: 5,
    time: "Cliente há 1 ano",
  },
  {
    text: "Adquirimos o ionizador e o resultado foi simplesmente espetacular. A água está cristalina, com aparência impecável, e a manutenção ficou muito mais fácil. Superou todas as expectativas!",
    name: "Carlos Da Silva",
    city: "Joinville, SC",
    avatar: "C",
    stars: 5,
    time: "Cliente há 30 dias",
  },
  {
    text: "Ótimo equipamento, melhorou muito a qualidade da água. Não preciso mais ficar lutando com cloro toda semana.",
    name: "Wagner Freitas",
    city: "Criciúma, SC",
    avatar: "W",
    stars: 5,
    time: "Alta utilização",
  },
];

const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/RuMhUBBZqNZBQ4ZQA";

const TestimonialsSection = () => (
  <section id="depoimentos" className="section-spacing bg-section-alt">
    <div className="container">
      <Reveal>
        <div className="text-center max-w-xl mx-auto mb-12 md:mb-16">
          <p className="text-caption font-semibold uppercase text-accent mb-4">Depoimentos reais</p>
          <h2 className="font-display text-display-lg font-bold text-foreground">
            Clientes que já eliminaram o cloro
          </h2>
          <p className="text-body-lg text-muted-foreground font-light mt-4">
            Veja o que dizem quem já fez a mudança
          </p>
        </div>
      </Reveal>

      {/* Google Rating Summary */}
      <Reveal delay={0.05}>
        <div className="max-w-lg mx-auto text-center mb-12">
          <div className="flex justify-center gap-1.5 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={28} className="fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="font-display text-3xl font-bold text-foreground mb-1">5.0 de 5</p>
          <p className="text-body-sm text-muted-foreground mb-5">Baseado em avaliações reais do Google</p>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border bg-card text-foreground font-medium text-sm hover:border-accent/40 hover:shadow-card-hover transition-all duration-300"
          >
            Ver Todas as Avaliações no Google
            <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          </a>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-primary/5 rounded-2xl p-5">
              <p className="font-display text-3xl font-bold text-primary">5.0</p>
              <p className="text-body-sm text-muted-foreground mt-1">Avaliação Google</p>
            </div>
            <div className="bg-accent/5 rounded-2xl p-5">
              <p className="font-display text-3xl font-bold text-accent">100%</p>
              <p className="text-body-sm text-muted-foreground mt-1">Recomendação</p>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <div className="bg-card rounded-2xl border border-border/50 p-7 md:p-8 hover:shadow-card-hover transition-all duration-500 relative h-full flex flex-col">
              <Quote size={28} className="text-accent/8 absolute top-7 right-7" strokeWidth={1} />
              <div className="flex gap-0.5 mb-5">
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} size={13} className="fill-accent/80 text-accent/80" />
                ))}
              </div>
              <p className="text-body-sm text-foreground/80 leading-relaxed mb-6 flex-1 font-light">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                  <span className="font-display font-bold text-accent text-xs">{t.avatar}</span>
                </div>
                <div>
                  <span className="font-display font-semibold text-foreground text-sm block leading-tight">{t.name}</span>
                  <span className="text-muted-foreground text-xs">{t.city} · {t.time}</span>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* CTA after testimonials */}
      <Reveal delay={0.5}>
        <div className="mt-14 text-center">
          <p className="text-muted-foreground text-body-sm mb-5 font-light">
            Quer resultados como esses na sua piscina?
          </p>
          <Button variant="cta" size="lg" className="group" asChild>
            <a href="https://wa.me/5548984648635?text=Vi%20os%20depoimentos%20e%20quero%20saber%20mais" target="_blank" rel="noopener noreferrer">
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

export default TestimonialsSection;
