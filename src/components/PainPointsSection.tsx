import { Card } from "@/components/ui/card";
import { Clock, FileX, AlertTriangle, TrendingDown } from "lucide-react";

const PainPointsSection = () => {
  const painPoints = [
    {
      icon: <Clock className="w-8 h-8 text-warning" />,
      title: "Burocracia Excessiva",
      description: "Processos manuais consomem horas preciosas da equipe com documentações físicas e deslocamentos desnecessários."
    },
    {
      icon: <FileX className="w-8 h-8 text-destructive" />,
      title: "Insegurança Documental",
      description: "Documentos físicos podem ser perdidos, falsificados ou questionados juridicamente, gerando riscos operacionais."
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-warning" />,
      title: "Tempo Perdido",
      description: "Deslocamentos para cartórios, filas e processos presenciais impactam diretamente na produtividade empresarial."
    },
    {
      icon: <TrendingDown className="w-8 h-8 text-destructive" />,
      title: "Custos Operacionais",
      description: "Gastos com impressões, reconhecimentos de firma e deslocamentos que poderiam ser eliminados."
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Problemas que Sua Empresa Enfrenta
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Identifique os desafios burocráticos que impactam a eficiência 
            e os custos operacionais da sua organização
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {painPoints.map((point, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-medium transition-all duration-300 border-l-4 border-l-destructive/50">
              <div className="mb-4 flex justify-center">
                {point.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {point.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {point.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-8 bg-gradient-to-r from-destructive/10 to-warning/10 rounded-2xl border border-destructive/20">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Quanto Tempo e Dinheiro Sua Empresa Está Perdendo?
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              Processos manuais podem custar até <strong>40% mais tempo</strong> e gerar 
              <strong> riscos jurídicos desnecessários</strong> para o seu negócio.
            </p>
            <div className="bg-background p-4 rounded-lg inline-block">
              <p className="text-sm text-muted-foreground">
                ⚠️ <strong>Atenção:</strong> Documentos sem certificação digital podem ser questionados juridicamente
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainPointsSection;