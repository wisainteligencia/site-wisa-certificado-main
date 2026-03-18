import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import logoWisa from "@/assets/logo-wisa.png";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img
            src={logoWisa}
            alt="Wisa Consultoria"
            className="h-8 w-auto"
          />
        </div>

        {/* Menu + Botão */}
        <div className="flex items-center space-x-8">
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#servicos"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Serviços
            </a>
            <a
              href="#como-funciona"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Como Funciona
            </a>
            <a
              href="#depoimentos"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Depoimentos
            </a>
            <a
              href="#contato"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Contato
            </a>
          </nav>
          <a
            href="https://wa.me/553231980374"
            target="_blank"
            rel="noopener noreferrer"
          >
        <Button variant="cta" size="sm" className="gap-2">
            <Phone className="w-4 h-4" />
            Fale Conosco
          </Button>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;