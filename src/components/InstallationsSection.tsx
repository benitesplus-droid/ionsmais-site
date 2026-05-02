import { useState, useEffect, useCallback } from "react";
import { MapPin, Droplets, Search, X, MessageCircle, Users, Clock, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

const WHATSAPP_URL = "https://wa.me/5548984648635?text=" + encodeURIComponent("Olá! Vi as instalações no site e quero minha piscina assim!");

interface Installation {
  id: string;
  title: string;
  description: string;
  location: string;
  volume: string;
  model: string;
  category: string;
  featured: boolean;
  before_image_url: string | null;
  after_image_url: string | null;
  before_video_url: string | null;
  after_video_url: string | null;
}

const BeforeAfterImage = ({
  beforeImg,
  afterImg,
  beforeVideo,
  afterVideo,
  alt,
  onClickImage,
}: {
  beforeImg: string | null;
  afterImg: string | null;
  beforeVideo?: string | null;
  afterVideo?: string | null;
  alt: string;
  onClickImage?: (media: { src: string; poster?: string | null; isVideo: boolean; label: string }) => void;
}) => {
  const renderMedia = (
    img: string | null,
    video: string | null | undefined,
    label: string,
  ) => {
    if (video) {
      return (
        <video
          src={video}
          poster={img ?? undefined}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label={`${label} - ${alt}`}
          className="w-full h-56 object-cover cursor-pointer transition-transform duration-500 group-hover:scale-110"
          onClick={() =>
            onClickImage?.({
              src: video,
              poster: img,
              isVideo: true,
              label: `${label} - ${alt}`,
            })
          }
        />
      );
    }
    if (img) {
      return (
        <img
          src={img}
          alt={`${label} - ${alt}`}
          loading="lazy"
          className="w-full h-56 object-cover cursor-pointer transition-transform duration-500 group-hover:scale-110"
          onClick={() =>
            onClickImage?.({
              src: img,
              isVideo: false,
              label: `${label} - ${alt}`,
            })
          }
        />
      );
    }
    return (
      <div className="w-full h-56 bg-muted flex items-center justify-center text-muted-foreground text-xs">
        Sem mídia
      </div>
    );
  };

  return (
  <div className="relative w-full grid grid-cols-2 overflow-hidden rounded-t-2xl">
    <div className="relative group">
      {renderMedia(beforeImg, beforeVideo, "Antes")}
      <div className="absolute bottom-0 inset-x-0 bg-destructive text-white text-xs font-bold uppercase text-center py-2 flex items-center justify-center gap-1.5 tracking-wider">
        <span>✕ Antes</span>
        <Search className="w-3 h-3 opacity-70" />
      </div>
    </div>
    <div className="relative group">
      {renderMedia(afterImg, afterVideo, "Depois")}
      <div className="absolute bottom-0 inset-x-0 bg-accent text-white text-xs font-bold uppercase text-center py-2 flex items-center justify-center gap-1.5 tracking-wider">
        <span>✓ Depois</span>
        <Search className="w-3 h-3 opacity-70" />
      </div>
    </div>
    {/* Divider line */}
    <div className="absolute inset-y-0 left-1/2 w-0.5 bg-white/80 z-10" />
  </div>
  );
};

const InstallationCard = ({
  install,
  index,
  onClickImage,
}: {
  install: Installation;
  index: number;
  onClickImage?: (media: { src: string; poster?: string | null; isVideo: boolean; label: string }) => void;
}) => (
  <Reveal delay={0.05 + index * 0.08}>
    <div
      className={cn(
        "bg-card rounded-2xl border overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
        install.featured ? "border-accent/40 shadow-lg" : "border-border/50 shadow-premium"
      )}
    >
      <BeforeAfterImage
        beforeImg={install.before_image_url}
        afterImg={install.after_image_url}
        beforeVideo={install.before_video_url}
        afterVideo={install.after_video_url}
        alt={install.title}
        onClickImage={onClickImage}
      />

      {install.featured && (
        <div className="bg-accent/10 text-accent text-xs font-bold text-center py-1.5 tracking-wide">
          ⭐ CASO DE DESTAQUE
        </div>
      )}

      <div className="px-5 pt-4 pb-5 flex flex-col flex-1">
        <h3 className="font-display text-base font-bold text-foreground mb-2 leading-snug">
          {install.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-3">
          {install.description}
        </p>

        {/* Stats */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1 bg-muted/50 px-2.5 py-1 rounded-full">
            <Droplets className="w-3.5 h-3.5 text-accent" />
            {install.volume}
          </span>
          <span className="flex items-center gap-1 bg-muted/50 px-2.5 py-1 rounded-full">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            {install.location}
          </span>
          <span className="bg-accent/10 text-accent font-bold px-2.5 py-1 rounded-full">
            {install.model}
          </span>
        </div>

        {/* Social proof phrase */}
        <p className="text-xs text-accent font-semibold italic mb-4 border-l-2 border-accent/30 pl-3">
          "Hoje a água se mantém cristalina sem uso de cloro"
        </p>

        {/* CTA */}
        <div className="mt-auto">
          <Button variant="cta" size="sm" className="w-full group" asChild>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={15} />
              Quero minha piscina assim
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  </Reveal>
);

const InstallationsSection = () => {
  const [installations, setInstallations] = useState<Installation[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<{ src: string; poster?: string | null; isVideo: boolean; label: string } | null>(null);

  const openLightbox = useCallback(
    (media: { src: string; poster?: string | null; isVideo: boolean; label: string }) => {
      setLightbox(media);
    },
    [],
  );

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [lightbox, closeLightbox]);

  useEffect(() => {
    supabase
      .from("installations")
      .select("*")
      .order("display_order", { ascending: true })
      .then(({ data }) => {
        if (data) setInstallations(data);
        setLoading(false);
      });
  }, []);

  const featured = installations.filter((i) => i.featured);
  const regular = installations.filter((i) => !i.featured);

  if (!loading && installations.length === 0) return null;

  return (
    <section id="instalacoes" className="section-spacing bg-background">
      <div className="container">
        {/* Header */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <p className="text-caption font-semibold uppercase text-accent mb-4">
              Resultados Reais
            </p>
            <h2 className="font-display text-display-lg font-bold text-foreground mb-5">
              Veja o resultado real nas piscinas dos nossos clientes
            </h2>
            <p className="text-body-lg text-muted-foreground font-light">
              Piscinas que estavam verdes, turvas e com excesso de cloro foram
              transformadas com o ionizador IONSMAIS. Confira as fotos reais.
            </p>
          </div>
        </Reveal>

        {loading ? (
          <div className="text-center py-12 text-muted-foreground">Carregando...</div>
        ) : (
          <>
            {/* Featured */}
            {featured.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {featured.map((install, i) => (
                  <InstallationCard key={install.id} install={install} index={i} onClickImage={openLightbox} />
                ))}
              </div>
            )}

            {/* Regular */}
            {regular.length > 0 && (
              <>
                <Reveal delay={0.1}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-accent rounded-full" />
                    <h3 className="font-display text-xl font-bold text-foreground">
                      Todas as Transformações
                    </h3>
                  </div>
                </Reveal>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regular.map((install, i) => (
                    <InstallationCard key={install.id} install={install} index={i} onClickImage={openLightbox} />
                  ))}
                </div>
              </>
            )}

            {/* Bottom CTA */}
            <Reveal delay={0.2}>
              <div className="text-center mt-12 md:mt-16">
                <p className="text-body-lg text-muted-foreground mb-6">
                  Quer ver sua piscina transformada como essas?
                </p>
                <Button variant="cta" size="lg" className="group text-base" asChild>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={18} />
                    Falar com especialista
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
              </div>
            </Reveal>
          </>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors z-10"
            aria-label="Fechar"
          >
            <X className="w-8 h-8" />
          </button>
          <p className="absolute top-5 left-1/2 -translate-x-1/2 text-white/90 text-sm font-medium">
            {lightbox.label}
          </p>
          {lightbox.isVideo ? (
            <video
              src={lightbox.src}
              poster={lightbox.poster ?? undefined}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="max-w-full max-h-[85vh] rounded-lg object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img
              src={lightbox.src}
              alt={lightbox.label}
              className="max-w-full max-h-[85vh] rounded-lg object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          )}
        </div>
      )}
    </section>
  );
};

export default InstallationsSection;
