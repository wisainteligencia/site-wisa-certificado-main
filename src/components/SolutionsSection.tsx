import { Check, Monitor, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";

const SolutionsSection = () => {
  return (
    <section id="servicos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Soluções</span>
          <h2 className="text-3xl md:text-4xl font-semibold mt-3 mb-4">
            e-CNPJ A1 vs A3: Qual escolher?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Oferecemos certificados ICP-Brasil com validade jurídica plena.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="glass-card p-8 hover-lift">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center">
                <Monitor className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">e-CNPJ A1</h3>
                <span className="text-primary text-sm">Arquivo Digital</span>
              </div>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">Armazenado no computador (.pfx)</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">Validade de 1 ano</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">Permite cópia de backup</span>
              </li>
            </ul>
            
            <div className="pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground mb-2">A partir de</p>
              <p className="text-3xl font-semibold text-primary mb-4">R$ 160</p>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => window.open('https://loja.infinitepay.io/upinteligenciadigital/asi9738-certificado-digital-a1-e-cnpj-validade-1', '_blank')} // LINK ERRADO
              >
                Escolher A1
              </Button>
            </div>
          </div>
          
          <div className="glass-card p-8 hover-lift border-primary/30">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center">
                <CreditCard className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">e-CNPJ A3</h3>
                <span className="text-primary text-sm">Token ou Cartão</span>
              </div>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">Token USB ou cartão</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">Validade de 1 a 3 anos</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">Maior segurança</span>
              </li>
            </ul>
            
            <div className="pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground mb-2">A partir de</p>
              <p className="text-3xl font-semibold text-primary mb-4">R$ 350</p>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => window.open('https://loja.infinitepay.io/upinteligenciadigital/iwm1834-certificado-digital-e-cnpj-a3-validade-3-a', '_blank')} // LINK ERRADO
              >
                Escolher A3
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://wa.me/553231980374?text=Olá,+gostaria+de+solicitar+uma+orientação+especializada+sobre+o+certificado+digital+e-cnpj+a1+e+a3."
            target="_blank"
            rel="noopener noreferrer"
          >
          <Button variant="cta" size="lg">Solicitar Orientação Especializada</Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
