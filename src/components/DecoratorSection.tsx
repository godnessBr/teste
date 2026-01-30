import { Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import logoLight from "@/assets/logo-light.png";
import logoDark from "@/assets/logo-dark.png";

const DecoratorSection = () => {
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 animate-float" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image Side */}
            <div
              ref={imageRef}
              className={`relative ${imageVisible ? "animate-fade-in-left" : "opacity-0"}`}
            >
              <div className="relative z-10">
                <div className="aspect-square max-w-md mx-auto bg-gradient-pink rounded-3xl p-8 shadow-card flex items-center justify-center">
                  {/* Light Mode Logo */}
                  <img
                    src={logoLight}
                    alt="Janaina Zago - Designer de Festas"
                    className="w-full h-full object-contain dark:hidden"
                  />
                  {/* Dark Mode Logo */}
                  <img
                    src={logoDark}
                    alt="Janaina Zago - Designer de Festas"
                    className="w-full h-full object-contain hidden dark:block"
                  />
                </div>
              </div>
              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primary/30 rounded-3xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/50 rounded-full blur-xl" />
            </div>

            {/* Content Side */}
            <div
              ref={contentRef}
              className={contentVisible ? "animate-fade-in-right" : "opacity-0"}
            >
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Conheça a Decoradora
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mt-2 mb-6">
                <span className="text-gradient-gold">Janaina Zago</span>
              </h2>

              <div className="relative mb-6">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-accent" />
                <p className="text-lg text-muted-foreground leading-relaxed pl-8">
                  Desde criança, sempre fui encantada pelo universo das festas e
                  celebrações. A magia de transformar um espaço comum em um
                  cenário dos sonhos sempre me fascinou.
                </p>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Com formação em Design e especialização em decoração cenográfica,
                dedico cada projeto com o mesmo amor e atenção que daria para a
                festa do meu próprio filho. Acredito que cada detalhe conta uma
                história e que cada festa deve ser{" "}
                <strong className="text-foreground">única e inesquecível</strong>.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Minha missão é traduzir sonhos em realidade, criando ambientes
                que emocionam pais e encantam crianças. Cada festa é uma nova
                oportunidade de superar expectativas e criar{" "}
                <strong className="text-foreground">memórias que durarão para sempre</strong>.
              </p>

              {/* Signature */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-0.5 bg-gradient-gold rounded-full" />
                <p className="font-display text-xl text-primary italic">
                  Janaina Zago
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DecoratorSection;
