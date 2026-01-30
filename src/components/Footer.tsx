import { Heart } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { SOCIAL_LINKS } from "@/constants/contact";
import logoLight from "@/assets/logo-light.png";
import logoDark from "@/assets/logo-dark.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { ref: footerRef, isVisible: footerVisible } = useScrollAnimation();



  return (
    <footer
      ref={footerRef}
      className={`bg-card py-12 border-t border-border ${footerVisible ? "animate-fade-in" : "opacity-0"}`}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo */}
            <div className="flex flex-col items-center md:items-start">
              {/* Light Mode Logo */}
              <img
                src={logoLight}
                alt="Janaina Zago - Designer de Festas"
                className="h-20 w-auto mb-2 dark:hidden"
              />
              {/* Dark Mode Logo */}
              <img
                src={logoDark}
                alt="Janaina Zago - Designer de Festas"
                className="h-20 w-auto mb-2 hidden dark:block"
              />
              <p className="text-sm text-muted-foreground text-center md:text-left">
                Transformando sonhos em realidade
              </p>
            </div>

            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="my-8 h-px bg-border" />

          {/* Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>
              © {currentYear} Janaina Zago - Designer de Festas. Todos os
              direitos reservados.
            </p>
            <p className="flex items-center gap-1">
              Feito com <Heart className="w-4 h-4 text-secondary-foreground fill-secondary-foreground" /> para
              momentos especiais
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
