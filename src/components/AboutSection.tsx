import { Heart, Star, Users, Award } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();
  const { ref: featuresRef, isVisible: featuresVisible } = useScrollAnimation();

  const features = [
    {
      icon: Heart,
      title: "Paixão",
      description: "Amor pelo que fazemos em cada detalhe",
    },
    {
      icon: Star,
      title: "Excelência",
      description: "Compromisso com a mais alta qualidade",
    },
    {
      icon: Users,
      title: "Personalização",
      description: "Cada festa é única como seu filho",
    },
    {
      icon: Award,
      title: "Experiência",
      description: "+8 anos criando momentos mágicos",
    },
  ];

  return (
    <section id="sobre" className="py-20 md:py-32 bg-gradient-hero relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-float" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 ${headerVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Nossa História
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Sobre a <span className="text-gradient-gold">Empresa</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full" />
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          <div 
            ref={contentRef}
            className={`bg-card rounded-3xl p-8 md:p-12 shadow-card ${contentVisible ? "animate-scale-in" : "opacity-0"}`}
          >
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              Somos uma equipe apaixonada por criar{" "}
              <strong className="text-foreground">experiências inesquecíveis</strong> por
              meio da decoração de festas cenográficas. Nossa missão é transformar
              sonhos em realidade, desenvolvendo ambientes temáticos que encantam e
              surpreendem.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Com mais de <strong className="text-foreground">8 anos de experiência</strong> no
              mercado, já realizamos inúmeros eventos, sempre com o compromisso de
              superar as expectativas de nossos clientes. Unimos{" "}
              <strong className="text-foreground">criatividade, design e atenção aos detalhes</strong>{" "}
              para entregar eventos únicos e totalmente personalizados.
            </p>
          </div>

          {/* Features Grid */}
          <div 
            ref={featuresRef}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
          >
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`bg-card rounded-2xl p-6 text-center shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 group ${
                  featuresVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors duration-300">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
