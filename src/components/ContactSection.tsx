import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import Reveal from "@/components/Reveal";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const ContactSection = () => {
  const [sending, setSending] = useState(false);
  const [poolType, setPoolType] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    try {
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          name: formData.get("name") as string,
          phone: formData.get("phone") as string,
          email: formData.get("email") as string,
          poolType: poolType,
          message: formData.get("message") as string,
        },
      });

      if (error) throw error;

      toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      form.reset();
      setPoolType("");
    } catch (err) {
      console.error("Erro ao enviar:", err);
      toast.error("Erro ao enviar mensagem. Tente novamente.");
    } finally {
      setSending(false);
    }
  };

  const inputClass = "h-12 rounded-xl bg-section-alt border-transparent focus:border-accent/30 focus:bg-background transition-all duration-300 text-sm placeholder:text-muted-foreground/60";

  return (
    <section id="contato" className="section-spacing bg-section-alt">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center max-w-5xl mx-auto">
          {/* Left - Copy */}
          <Reveal direction="left">
            <div>
              <p className="text-caption font-semibold uppercase text-accent mb-4">Contato</p>
              <h2 className="font-display text-display-lg font-bold text-foreground mb-5">
                Vamos conversar?
              </h2>
              <p className="text-body-lg text-muted-foreground font-light leading-relaxed mb-8">
                Preencha o formulário e nossa equipe especializada entrará em contato para tirar todas as suas dúvidas.
              </p>
              <div className="space-y-4 text-body-sm text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Resposta em até 24 horas
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Orçamento sem compromisso
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Atendimento em todo o Brasil
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right - Form */}
          <Reveal direction="right">
            <div className="bg-card rounded-3xl border border-border/50 shadow-premium p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input name="name" placeholder="Nome completo" required className={inputClass} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input name="phone" placeholder="Telefone" type="tel" required className={inputClass} />
                  <Input name="email" placeholder="E-mail" type="email" required className={inputClass} />
                </div>
                <Select value={poolType} onValueChange={setPoolType}>
                  <SelectTrigger className={inputClass}>
                    <SelectValue placeholder="Tipo de piscina" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="residencial">Residencial</SelectItem>
                    <SelectItem value="condominio">Condomínio</SelectItem>
                    <SelectItem value="academia">Academia</SelectItem>
                    <SelectItem value="hotel">Hotel / Pousada</SelectItem>
                    <SelectItem value="clinica">Clínica</SelectItem>
                    <SelectItem value="clube">Clube</SelectItem>
                    <SelectItem value="outro">Outro</SelectItem>
                  </SelectContent>
                </Select>
                <Textarea name="message" placeholder="Mensagem (opcional)" rows={3} className="rounded-xl bg-section-alt border-transparent focus:border-accent/30 focus:bg-background transition-all duration-300 resize-none text-sm placeholder:text-muted-foreground/60" />
                <Button variant="cta" size="lg" className="w-full group" type="submit" disabled={sending}>
                  {sending ? "Enviando..." : (
                    <>
                      Quero mais informações
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
