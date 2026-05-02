import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const whatsappLink = (msg: string) =>
  `https://wa.me/5548984648635?text=${encodeURIComponent(msg)}`;

const CTA = ({ text, msg }: { text: string; msg: string }) => (
  <a
    href={whatsappLink(msg)}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 text-accent font-medium hover:underline mt-3"
  >
    <MessageCircle size={14} />
    {text}
  </a>
);

const faqs = [
  {
    q: "O ionizador realmente substitui o cloro da piscina?",
    a: (
      <>
        <p>Sim! O ionizador libera íons de cobre e prata na água, que eliminam bactérias e algas de forma natural. O peróxido de hidrogênio complementa a oxidação das impurezas. Juntos, eles mantêm a água cristalina <strong>sem a necessidade de cloro</strong>.</p>
        <p className="mt-2">Já atendemos piscinas de até 120 mil litros com resultados excelentes.</p>
      </>
    ),
  },
  {
    q: "Quanto vou economizar com o ionizador?",
    a: (
      <>
        <p>A maioria dos nossos clientes relata uma <strong>redução de 70% a 90% nos gastos</strong> com produtos químicos. O peróxido de hidrogênio é muito mais barato que o cloro, e a manutenção se torna muito mais simples e espaçada.</p>
        <p className="mt-2">Em muitos casos, o ionizador se paga em menos de 12 meses.</p>
        <CTA text="Solicite uma análise gratuita da sua piscina" msg="Olá! Quero saber quanto vou economizar com o ionizador na minha piscina" />
      </>
    ),
  },
  {
    q: "É seguro para crianças, idosos e pessoas com pele sensível?",
    a: (
      <>
        <p><strong>Totalmente seguro.</strong> Sem cloro na água, acabam os problemas de olhos vermelhos, pele ressecada, alergias e aquele cheiro forte. A água fica suave e agradável — ideal para crianças pequenas, idosos e pessoas com dermatite ou pele sensível.</p>
      </>
    ),
  },
  {
    q: "Serve para qualquer tipo e tamanho de piscina?",
    a: (
      <>
        <p>Sim. Trabalhamos com modelos para piscinas <strong>de 5 mil a mais de 120 mil litros</strong>, incluindo piscinas de fibra, vinil, alvenaria e concreto. Também atendemos piscinas residenciais e coletivas (condomínios, clubes, academias).</p>
        <CTA text="Podemos analisar sua piscina — fale conosco" msg="Olá! Quero saber se o ionizador serve para minha piscina" />
      </>
    ),
  },
  {
    q: "Como é feita a instalação? É complicado?",
    a: (
      <>
        <p>A instalação é <strong>simples e rápida</strong>, feita no sistema de circulação da piscina (casa de máquinas). Não precisa de obra. Na maioria dos casos, instalamos em poucas horas e a piscina já pode ser usada no mesmo dia.</p>
      </>
    ),
  },
  {
    q: "Em quanto tempo vejo resultado na água?",
    a: (
      <>
        <p>Os primeiros resultados aparecem <strong>já nas primeiras 48 horas</strong>. Em cerca de uma semana, a diferença na transparência e na sensação da água é nítida. Clientes relatam que a água fica com aparência de "água mineral".</p>
      </>
    ),
  },
  {
    q: "E se minha piscina estiver verde? O ionizador resolve?",
    a: (
      <>
        <p>Sim! Primeiro fazemos um <strong>tratamento de choque</strong> com peróxido para recuperar a água. Depois, o ionizador mantém a piscina cristalina de forma contínua. Já recuperamos dezenas de piscinas que estavam verdes há semanas.</p>
        <CTA text="Mande uma foto da sua piscina no WhatsApp" msg="Olá! Minha piscina está verde, quero saber se o ionizador pode resolver" />
      </>
    ),
  },
  {
    q: "Qual a manutenção necessária depois de instalar?",
    a: (
      <>
        <p>A manutenção é <strong>mínima e simplificada</strong>. Basicamente, você adiciona peróxido periodicamente (a cada 7-15 dias, dependendo do uso) e faz a limpeza normal da piscina. Sem precisar medir pH constantemente ou adicionar vários produtos como no tratamento com cloro.</p>
      </>
    ),
  },
  {
    q: "O ionizador gasta muita energia elétrica?",
    a: (
      <>
        <p><strong>Praticamente nada.</strong> O consumo é equivalente ao de uma lâmpada de LED. Funciona junto com a bomba da piscina, sem impacto na conta de energia.</p>
      </>
    ),
  },
  {
    q: "Tem garantia? E se der algum problema?",
    a: (
      <>
        <p>Sim, todos os nossos ionizadores possuem <strong>garantia de fábrica</strong>. Além disso, oferecemos suporte técnico contínuo via WhatsApp. Se tiver qualquer dúvida ou problema, estamos sempre disponíveis para ajudar.</p>
        <CTA text="Fale com nosso suporte agora" msg="Olá! Quero saber mais sobre a garantia do ionizador" />
      </>
    ),
  },
  {
    q: "Posso financiar ou parcelar a compra?",
    a: (
      <>
        <p>Sim! Trabalhamos com <strong>condições facilitadas de pagamento</strong>. Consulte nosso time comercial para conhecer as opções disponíveis e encontrar a melhor forma para você.</p>
        <CTA text="Consulte as condições de pagamento" msg="Olá! Quero saber as condições de pagamento do ionizador" />
      </>
    ),
  },
  {
    q: "Por que escolher o IONSMAIS e não outra marca?",
    a: (
      <>
        <p>O IONSMAIS oferece <strong>tecnologia comprovada, suporte dedicado e instalação profissional</strong>. Nossos clientes destacam a qualidade do atendimento, o acompanhamento pós-venda e os resultados reais na água. Não vendemos apenas um produto — entregamos uma solução completa.</p>
      </>
    ),
  },
];

const FAQSection = () => (
  <section id="faq" className="section-spacing bg-background">
    <div className="container">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-20">
          <p className="text-caption font-semibold uppercase text-accent mb-4">Perguntas Frequentes</p>
          <h2 className="font-display text-display-lg font-bold text-foreground mb-4">
            Ainda com dúvidas?
          </h2>
          <p className="text-body-lg text-muted-foreground">
            Veja abaixo as respostas ou{" "}
            <a
              href={whatsappLink("Olá! Tenho uma dúvida sobre o ionizador")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent font-semibold hover:underline"
            >
              fale com um especialista agora
            </a>
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-2.5">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-section-alt border-none rounded-2xl px-6 overflow-hidden data-[state=open]:shadow-premium data-[state=open]:bg-card data-[state=open]:border data-[state=open]:border-border/50 transition-all duration-500"
              >
                <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline py-5 text-[15px] tracking-tight [&[data-state=open]]:text-accent transition-colors">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6 font-normal text-body-sm [&_strong]:text-foreground [&_strong]:font-semibold">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Reveal>

      {/* CTA final */}
      <Reveal delay={0.15}>
        <div className="text-center mt-12 md:mt-16">
          <p className="text-body-lg text-muted-foreground mb-5">
            Não encontrou sua dúvida?
          </p>
          <Button variant="cta" size="lg" className="group" asChild>
            <a
              href={whatsappLink("Olá! Tenho uma dúvida sobre o ionizador para piscina")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              Falar com especialista
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </Reveal>
    </div>
  </section>
);

export default FAQSection;
