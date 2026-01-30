import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Mail, MapPin, Instagram, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { CONTACT_INFO, getWhatsAppLink } from "@/constants/contact";

const ContactSection = () => {
  const { toast } = useToast();
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: infoRef, isVisible: infoVisible } = useScrollAnimation();
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    theme: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Mensagem enviada!",
      description: "Em breve entraremos em contato com você.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      eventDate: "",
      theme: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const openWhatsApp = () => {
    const message = `Olá! Gostaria de solicitar um orçamento para decoração de festa.${formData.name ? `\n\nNome: ${formData.name}` : ""
      }${formData.theme ? `\nTema: ${formData.theme}` : ""}${formData.eventDate ? `\nData do evento: ${formData.eventDate}` : ""
      }`;

    window.open(getWhatsAppLink(message), "_blank");
  };

  const contactInfo = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "(00) 00000-0000",
      action: openWhatsApp,
    },
    {
      icon: Mail,
      label: "E-mail",
      value: CONTACT_INFO.EMAIL_ADDRESS,
      action: () => window.open(`mailto:${CONTACT_INFO.EMAIL_ADDRESS}`),
    },
    {
      icon: MapPin,
      label: "Localização",
      value: "Sua Cidade, Estado",
      action: null,
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@janainazago.festas",
      action: () => window.open("https://instagram.com/janainazago.festas", "_blank"),
    },
  ];

  return (
    <section id="contato" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-accent/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-float" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 ${headerVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Vamos conversar
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Solicite seu <span className="text-gradient-gold">Orçamento</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Conte-nos sobre a festa dos sonhos do seu filho e transformaremos
            em realidade!
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div
              ref={infoRef}
              className={`lg:col-span-2 space-y-6 ${infoVisible ? "animate-fade-in-left" : "opacity-0"}`}
            >
              <div className="bg-card rounded-3xl p-8 shadow-card">
                <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                  Entre em Contato
                </h3>

                <div className="space-y-4">
                  {contactInfo.map((item, index) => (
                    <div
                      key={item.label}
                      onClick={item.action || undefined}
                      className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${item.action
                          ? "cursor-pointer hover:bg-accent"
                          : ""
                        }`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="font-medium text-foreground">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <Button
                  variant="whatsapp"
                  size="xl"
                  className="w-full mt-6"
                  onClick={openWhatsApp}
                >
                  <MessageCircle className="w-5 h-5" />
                  Falar pelo WhatsApp
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div
              ref={formRef}
              className={`lg:col-span-3 ${formVisible ? "animate-fade-in-right" : "opacity-0"}`}
            >
              <form
                onSubmit={handleSubmit}
                className="bg-card rounded-3xl p-8 shadow-card"
              >
                <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                  Formulário de Orçamento
                </h3>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Nome completo *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      required
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      E-mail *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      required
                      className="bg-background"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Telefone/WhatsApp *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(00) 00000-0000"
                      required
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="eventDate"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Data do evento
                    </label>
                    <Input
                      id="eventDate"
                      name="eventDate"
                      type="date"
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="bg-background"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="theme"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Tema desejado
                  </label>
                  <Input
                    id="theme"
                    name="theme"
                    value={formData.theme}
                    onChange={handleChange}
                    placeholder="Ex: Princesas, Safari, Super-heróis..."
                    className="bg-background"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Mensagem
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Conte-nos mais sobre a festa dos sonhos do seu filho..."
                    rows={4}
                    className="bg-background resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Enviando..."
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar Solicitação
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
