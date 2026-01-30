import { Button } from "@/components/ui/button";
import { MessageCircle, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { getWhatsAppLink } from "@/constants/contact";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.1 });

  const scrollToContact = () => {
    const element = document.querySelector("#contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openWhatsApp = () => {
    window.open(getWhatsAppLink(), "_blank");
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Decoração de festas"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>

      {/* Floating decorative elements with float animation */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-accent/30 blur-2xl animate-float" />
      <div className="absolute bottom-40 right-20 w-32 h-32 rounded-full bg-secondary/40 blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/3 right-10 w-16 h-16 rounded-full bg-primary/20 blur-xl animate-float" style={{ animationDelay: "2s" }} />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 container mx-auto px-4 text-center pt-24"
      >
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 bg-accent/50 rounded-full mb-8 backdrop-blur-sm transition-all duration-700 ${contentVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">
              +8 anos transformando sonhos em realidade
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className={`font-display text-4xl md:text-5xl lg:text-7xl font-bold text-foreground mb-6 leading-tight transition-all duration-700 ${contentVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
            style={{ animationDelay: "150ms" }}
          >
            Transformamos momentos especiais em{" "}
            <span className="text-gradient-gold">memórias eternas</span>!
          </h1>

          {/* Subheading */}
          <p
            className={`text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 ${contentVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
            style={{ animationDelay: "300ms" }}
          >
            Decoração cenográfica personalizada para festas infantis. Criamos
            ambientes mágicos e únicos que encantam e surpreendem.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 ${contentVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
            style={{ animationDelay: "450ms" }}
          >
            <Button
              variant="hero"
              size="xl"
              onClick={scrollToContact}
              className="group"
            >
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Solicitar Orçamento
            </Button>
            <Button
              variant="whatsapp"
              size="xl"
              onClick={openWhatsApp}
              className="group"
            >
              <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Fale pelo WhatsApp
            </Button>
          </div>

          {/* Trust indicators */}
          <div
            className={`mt-16 flex flex-wrap justify-center gap-8 text-muted-foreground transition-all duration-700 ${contentVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
            style={{ animationDelay: "600ms" }}
          >
            <div className="text-center">
              <p className="text-3xl font-display font-bold text-primary">500+</p>
              <p className="text-sm">Festas realizadas</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-display font-bold text-primary">8+</p>
              <p className="text-sm">Anos de experiência</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-display font-bold text-primary">100%</p>
              <p className="text-sm">Clientes satisfeitos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
