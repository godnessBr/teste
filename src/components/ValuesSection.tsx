import { Lightbulb, Heart, Handshake, Target } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const values = [
  {
    icon: Handshake,
    title: "Colaboração",
    description: "Trabalhamos junto com nossos clientes para criar a festa perfeita",
  },
  {
    icon: Heart,
    title: "Transparência",
    description: "Comunicação clara e honesta em todas as etapas do processo",
  },
  {
    icon: Target,
    title: "Respeito",
    description: "Valorizamos cada cliente e suas necessidades individuais",
  },
  {
    icon: Lightbulb,
    title: "Inovação",
    description: "Buscamos constantemente novas tendências e desafios criativos",
  },
];

const ValuesSection = () => {
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation();

  return (
    <section className="py-20 md:py-32 bg-gradient-hero relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 animate-float" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content Side */}
            <div 
              ref={contentRef}
              className={contentVisible ? "animate-fade-in-left" : "opacity-0"}
            >
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                O que nos move
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mt-2 mb-6">
                Valores e <span className="text-gradient-gold">Propósito</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-gold rounded-full mb-8" />

              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Acreditamos que cada festa é uma oportunidade de criar{" "}
                <strong className="text-foreground">memórias duradouras</strong>. Nossa
                paixão está em transformar momentos simples em celebrações
                extraordinárias que ficam marcadas para sempre no coração das
                famílias.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Nossa equipe é movida pelo desejo de superar expectativas, sempre
                buscando{" "}
                <strong className="text-foreground">inovação e excelência</strong> em
                cada projeto. Cada sorriso de uma criança é a nossa maior
                recompensa.
              </p>
            </div>

            {/* Values Grid */}
            <div 
              ref={valuesRef}
              className="grid grid-cols-2 gap-6"
            >
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className={`bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 ${
                    index % 2 === 1 ? "mt-8" : ""
                  } ${valuesVisible ? "animate-fade-in-up" : "opacity-0"}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
