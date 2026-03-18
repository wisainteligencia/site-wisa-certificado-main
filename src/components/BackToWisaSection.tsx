import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const BackToWisaSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Visite o Site da WISA
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Conheça mais sobre nossas soluções de consultoria e sistemas para sua empresa
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              asChild
              variant="cta"
              size="lg"
              className="gap-2"
            >
              <a
                href="https://wisaconsultoriaesistemas.com.br"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-5 h-5" />
                Visitar Site da WISA
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BackToWisaSection;
