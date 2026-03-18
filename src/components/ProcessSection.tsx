import { FileText, Video, CheckCircle2, Download, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  { icon: FileText, step: "01", title: "Documentação", description: "Envie contrato social e documento do responsável." },
  { icon: Video, step: "02", title: "Validação", description: "Agende uma videoconferência." },
  { icon: CheckCircle2, step: "03", title: "Aprovação", description: "Certificado processado pela AC." },
  { icon: Download, step: "04", title: "Emissão", description: "Receba em até 24 horas." },
];

const ProcessSection = () => {
  return (
    <section id="como-funciona" className="py-20 bg-burgundy-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Como Funciona</span>
          <h2 className="text-3xl md:text-4xl font-semibold mt-3 mb-4">Processo simples e rápido</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="glass-card p-6 hover-lift relative">
              <span className="absolute top-4 right-4 text-5xl font-bold text-primary/10">{step.step}</span>
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                <step.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 glass-card p-8 max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-semibold mb-4">Suporte Especializado</h3>
          <p className="text-muted-foreground mb-6">Nossa equipe oferece orientação completa.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/553285166319?text=Olá,+gostaria+de+agendar+uma+consulta+para+o+certificado+digital." target="_blank" rel="noopener noreferrer">
            <Button variant="cta">
              <Clock className="w-4 h-4 mr-2" />
              Agendar Consulta
            </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
