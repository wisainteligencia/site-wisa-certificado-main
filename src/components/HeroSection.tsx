import { Button } from "@/components/ui/button";
import { Phone, ArrowRight, Shield, Zap, Award } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="pt-28 pb-20 min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/60 border border-border/50">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <span className="text-sm text-muted-foreground">De Minas Gerais para todo o Brasil</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
              Certificado Digital para{" "}
              <span className="text-primary">Empresas</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Segurança jurídica e conformidade legal para suas operações digitais. 
              Emissão de e-CNPJ A1 e A3 com atendimento especializado via videoconferência.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
            href="https://wa.me/553231980374"
            target="_blank"
            rel="noopener noreferrer"
          >
              <Button variant="cta" size="lg" className="gap-2">
                <Phone className="w-5 h-5" />
                Fale com um Especialista
              </Button>
              </a>
                <a href="#servicos">
                <Button variant="outline" size="lg" className="gap-2">
                  Conheça Nossos Serviços
                  <ArrowRight className="w-5 h-5" />
                </Button>
                </a>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="glass-card p-6 hover-lift">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Certificado Digital</h3>
                  <p className="text-muted-foreground text-sm">Segurança jurídica e conformidade legal para suas operações digitais</p>
                </div>
              </div>
            </div>
            
            <div className="glass-card p-6 hover-lift">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Emissão Rápida</h3>
                  <p className="text-muted-foreground text-sm">Processo simplificado com atendimento via videoconferência</p>
                </div>
              </div>
            </div>
            
            <div className="glass-card p-6 hover-lift">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Consultoria Especializada</h3>
                  <p className="text-muted-foreground text-sm">Parceria de negócios com visão estratégica e execução consistente</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
