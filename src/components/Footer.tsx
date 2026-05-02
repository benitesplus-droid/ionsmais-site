import { MessageCircle, Instagram } from "lucide-react";
import logoIonsmais from "@/assets/logo-ionsmais.png";

const links = [
  { label: "Benefícios", href: "#beneficios" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Comparação", href: "#comparacao" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

const Footer = () => (
  <footer className="bg-hero pt-20 pb-8">
    <div className="container">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-primary-foreground/50 text-body-sm pb-16 border-b border-primary-foreground/8">
        <div>
          <img src={logoIonsmais} alt="IONSMAIS Ionizadores" className="h-10 w-auto brightness-0 invert" />
          <p className="mt-4 font-light max-w-xs leading-relaxed">
            Ionizadores para piscinas. Tecnologia de ponta para uma água mais limpa, saudável e econômica.
          </p>
        </div>

        <div>
          <h4 className="text-caption font-semibold uppercase text-primary-foreground/30 mb-5 tracking-widest">Navegação</h4>
          <ul className="space-y-3">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-accent transition-colors duration-300 font-light">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-caption font-semibold uppercase text-primary-foreground/30 mb-5 tracking-widest">Contato</h4>
          <a
            href="https://wa.me/5548984648635"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-accent transition-colors duration-300 font-light"
          >
            <MessageCircle size={15} />
            WhatsApp
          </a>
          <a
            href="https://instagram.com/ionsmais"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 hover:text-accent transition-colors duration-300 font-light"
          >
            <Instagram size={15} />
            @ionsmais
          </a>
          <p className="mt-3 font-light">Atendimento em todo o Brasil</p>
        </div>
      </div>

      <div className="pt-8 text-center text-primary-foreground/20 text-caption uppercase tracking-widest">
        © {new Date().getFullYear()} IONSMAIS Ionizadores
      </div>
    </div>
  </footer>
);

export default Footer;
