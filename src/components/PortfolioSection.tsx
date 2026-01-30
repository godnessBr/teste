import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";

const portfolioItems = [
  {
    id: 1,
    image: portfolio2,
    title: "Festa Princesa",
    theme: "Realeza & Magia",
  },
  {
    id: 2,
    image: portfolio3,
    title: "Safari Adventure",
    theme: "Natureza & Aventura",
  },
  {
    id: 3,
    image: portfolio4,
    title: "Unicórnio Encantado",
    theme: "Fantasia & Cores",
  },
  {
    id: 4,
    image: portfolio5,
    title: "Circo Mágico",
    theme: "Diversão & Alegria",
  },
  {
    id: 5,
    image: portfolio6,
    title: "Jardim Encantado",
    theme: "Fadas & Flores",
  },
];

const PortfolioSection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation();

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "auto";
  };

  const navigateImage = (direction: "prev" | "next") => {
    if (selectedImage === null) return;
    
    if (direction === "prev") {
      setSelectedImage(
        selectedImage === 0 ? portfolioItems.length - 1 : selectedImage - 1
      );
    } else {
      setSelectedImage(
        selectedImage === portfolioItems.length - 1 ? 0 : selectedImage + 1
      );
    }
  };

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-gradient-hero relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-accent/20 rounded-full blur-3xl -translate-x-1/2 animate-float" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl translate-x-1/2 animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 ${headerVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Nossos Trabalhos
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Festas <span className="text-gradient-gold">Realizadas</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Confira alguns dos eventos especiais que tivemos o prazer de
            criar. Cada festa é uma obra única, pensada especialmente para
            nossos pequenos clientes.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {portfolioItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className={`group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-2 ${
                gridVisible ? "animate-scale-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="font-display text-xl font-bold text-background mb-1">
                  {item.title}
                </h3>
                <p className="text-background/80 text-sm">{item.theme}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center p-4 animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-background hover:text-accent transition-colors z-10"
            aria-label="Fechar"
          >
            <X size={32} />
          </button>

          {/* Navigation */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage("prev");
            }}
            className="absolute left-4 text-background hover:text-accent transition-colors z-10"
            aria-label="Anterior"
          >
            <ChevronLeft size={48} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage("next");
            }}
            className="absolute right-4 text-background hover:text-accent transition-colors z-10"
            aria-label="Próxima"
          >
            <ChevronRight size={48} />
          </button>

          {/* Image */}
          <img
            src={portfolioItems[selectedImage].image}
            alt={portfolioItems[selectedImage].title}
            className="max-w-full max-h-[85vh] object-contain rounded-lg animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Caption */}
          <div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-2xl font-bold text-background mb-1">
              {portfolioItems[selectedImage].title}
            </h3>
            <p className="text-background/70">
              {portfolioItems[selectedImage].theme}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;
