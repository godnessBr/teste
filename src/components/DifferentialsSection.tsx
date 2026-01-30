import { Palette, HeartHandshake, Users2, Trophy } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const differentials = [
  {
    icon: Palette,
    title: "Decoração Cenográfica Personalizada",
    description:
      "Cada projeto é desenvolvido exclusivamente para você, com cenários temáticos únicos que transformam qualquer espaço em um mundo de fantasia.",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento Próximo e Transparente",
    description:
      "Acompanhamos você em cada etapa do processo, desde a concepção da ideia até a montagem final, com total transparência e dedicação.",
  },
  {
    icon: Users2,
    title: "Equipe Engajada e Colaborativa",
    description:
      "Nossa equipe trabalha em perfeita sintonia, garantindo que cada detalhe seja executado com perfeição e dentro do prazo.",
  },
  {
    icon: Trophy,
    title: "Compromisso com Qualidade",
    description:
      "Utilizamos materiais de alta qualidade e técnicas avançadas de decoração para superar suas expectativas e criar eventos memoráveis.",
  },
];

const DifferentialsSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation();

  return (
    <section id="diferenciais" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-float" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 ${headerVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Por que nos escolher
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Nossos <span className="text-gradient-gold">Diferenciais</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full" />
        </div>

        {/* Differentials Grid */}
        <div 
          ref={gridRef}
          className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {differentials.map((item, index) => (
            <div
              key={item.title}
              className={`group relative bg-card rounded-3xl p-8 shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-2 overflow-hidden ${
                gridVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-pink opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500">
                  <item.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-500" />
                </div>

                {/* Number badge */}
                <span className="absolute top-6 right-6 font-display text-6xl font-bold text-accent/50 group-hover:text-primary/20 transition-colors duration-500">
                  0{index + 1}
                </span>

                {/* Content */}
                <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
