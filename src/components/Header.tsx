import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoIonsmais from "@/assets/logo-ionsmais.png";

const navLinks = [
  { label: "Benefícios", href: "#beneficios" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Instalações", href: "#instalacoes" },
  { label: "Comparação", href: "#comparacao" },
  { label: "Coletivas", href: "#coletivas" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
  { label: "Calculadora", href: "/calculadora", isPage: true },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-background shadow-premium py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container flex items-center justify-between">
        <a href="#inicio" className="relative z-10">
          <img src={logoIonsmais} alt="IONSMAIS Ionizadores" className={`h-[80px] md:h-[120px] lg:h-[180px] w-auto transition-all duration-500 ${scrolled ? "brightness-100" : "brightness-0 invert"}`} />
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`px-3.5 py-2 rounded-full text-[13px] font-bold transition-all duration-300 ${
                l.isPage
                  ? "bg-accent text-accent-foreground hover:bg-accent/90"
                  : scrolled
                    ? "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    : "text-primary-foreground/60 hover:text-primary-foreground hover:bg-primary-foreground/8"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button
            variant={scrolled ? "cta" : "heroOutline"}
            size="sm"
            asChild
          >
            <a href="https://wa.me/5548984648635" target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
          </Button>
        </div>

        <button
          className={`lg:hidden relative z-10 p-2 rounded-full transition-colors ${
            scrolled ? "text-primary hover:bg-muted/60" : "text-primary-foreground hover:bg-primary-foreground/10"
          }`}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-4 right-4 mt-2 bg-background rounded-2xl overflow-hidden shadow-premium"
          >
            <nav className="flex flex-col p-3 gap-0.5">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-bold text-foreground/70 hover:text-foreground py-2.5 px-4 rounded-xl hover:bg-muted/60 transition-all"
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-2 px-1 pb-1">
                <Button variant="cta" size="default" asChild className="w-full">
                  <a href="https://wa.me/5548984648635" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Falar no WhatsApp</a>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
