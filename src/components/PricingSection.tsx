import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  CreditCard, 
  Banknote, 
  QrCode, 
  Calendar,
  Calculator,
  Percent,
  CheckCircle,
  Info
} from "lucide-react";

  const PricingSection = () => {
    const pricingPlans = [
      {
        type: "e-CNPJ A1",
        validity: "1 ano",
        basePrice: "160",
        link: "https://loja.infinitepay.io/wisasistemas/itq0677-certificado-digital-e-cnpj-a3-validade-3-a",
        description: "Arquivo digital para instalação em computadores",
        features: [
          "Certificado em arquivo .pfx",
          "Instalação em computadores",
          "Suporte técnico incluído",
          "Manual de instalação",
          "Backup orientado"
        ],
        popular: false
      },
      {
        type: "e-CNPJ A3 Token",
        validity: "3 anos",
        basePrice: "399", 
        link: "https://loja.infinitepay.io/wisasistemas/itq0677-certificado-digital-e-cnpj-a3-validade-3-a",
        description: "Certificado Digital + Token USB",
        features: [
          "Token USB criptográfico",
          "Uso em qualquer computador", 
          "Driver incluso",
          "Instalação assistida",
          "Suporte prioritário"
        ],
        popular: true
      },
      {
        type: "e-CNPJ A3 Cartão",
        validity: "3 anos", 
        basePrice: "359",
        link: "https://loja.infinitepay.io/wisasistemas/iwm1834-certificado-digital-e-cnpj-a3-validade-3-a",
        description: "Smart Card com máxima segurança",
        features: [
          "Smart Card + Leitora",
          "Segurança máxima",
          "Uso em qualquer PC",
          "Software incluso",
          "Treinamento incluído"
        ],
        popular: false
      }
    ];

  const paymentMethods = [
    {
      name: "PIX",
      icon: <QrCode className="w-6 h-6" />,
      description: "Pagamento instantâneo",
      color: "text-accent"
    },
    {
      name: "Boleto Bancário",
      icon: <Banknote className="w-6 h-6" />,
      description: "Vencimento em 3 dias úteis",
      color: "text-primary"
    },
    {
      name: "Cartão de Crédito",
      icon: <CreditCard className="w-6 h-6" />,
      description: "Parcelamento 6x sem juros",
      color: "text-warning"
    }
  ];

  const additionalCosts = [
    {
      item: "Taxa da Autoridade Certificadora (AC)",
      range: "R$ 50 - R$ 150",
      description: "Varia conforme AC escolhida"
    },
    {
      item: "Validação por Videoconferência",
      range: "Incluso",
      description: "Sem custo adicional no primeiro atendimento"
    },
    {
      item: "Renovação",
      range: "10% desconto",
      description: "Desconto especial para clientes"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Investimento e Formas de Pagamento
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Valores transparentes e condições facilitadas para implementação 
            do certificado digital na sua empresa
          </p>
        </div>

        {/* Planos de certificado */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {pricingPlans.map((plan, index) => (
            <Card key={index} className={`p-8 relative hover:shadow-medium transition-all duration-300 ${
              plan.popular ? 'border-primary/50 shadow-medium' : ''
            }`}>
              {plan.popular && (
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                  Mais Escolhido
                </Badge>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.type}</h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                
                <div className="mb-4">
                  <span className="text-3xl font-bold text-primary">R$ {plan.basePrice}</span>
                </div>
                
                <Badge variant="secondary" className="text-xs">
                  <Calendar className="w-3 h-3 mr-1" />
                  Validade: {plan.validity}
                </Badge>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={plan.popular ? "cta" : "outline"} 
                className="w-full"
              >
                Escolher {plan.type}
              </Button>
            </Card>
          ))}
        </div>

        {/* Formas de pagamento */}
        <Card className="p-8 mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
            Formas de Pagamento
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {paymentMethods.map((method, index) => (
              <div key={index} className="text-center p-6 border border-border rounded-lg hover:shadow-soft transition-all duration-300">
                <div className={`${method.color} mb-4 flex justify-center`}>
                  {method.icon}
                </div>
                <h4 className="font-semibold text-foreground mb-2">{method.name}</h4>
                <p className="text-sm text-muted-foreground mb-3">{method.description}</p>
                <Badge variant="secondary" className="text-xs bg-success/10 text-success">
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default PricingSection;