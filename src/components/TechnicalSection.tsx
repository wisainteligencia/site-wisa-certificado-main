import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  HardDrive, 
  CreditCard, 
  Calendar, 
  Smartphone, 
  Shield, 
  Database,
  CheckCircle,
  XCircle,
  Info
} from "lucide-react";

const TechnicalSection = () => {
  const comparison = [
    {
      feature: "Armazenamento",
      a1: { text: "Arquivo no computador", icon: <HardDrive className="w-4 h-4" />, available: true },
      a3: { text: "Token/Cartão criptográfico", icon: <CreditCard className="w-4 h-4" />, available: true }
    },
    {
      feature: "Mobilidade",
      a1: { text: "Pode ser instalado em vários PCs", icon: <CheckCircle className="w-4 h-4" />, available: true },
      a3: { text: "Total portabilidade", icon: <CheckCircle className="w-4 h-4" />, available: true }
    },
    {
      feature: "Validade",
      a1: { text: "1 ano", icon: <Calendar className="w-4 h-4" />, available: true },
      a3: { text: "1 a 3 anos", icon: <Calendar className="w-4 h-4" />, available: true }
    },
    {
      feature: "Backup",
      a1: { text: "Requer backup manual", icon: <Database className="w-4 h-4" />, available: false },
      a3: { text: "Não necessita backup", icon: <Shield className="w-4 h-4" />, available: true }
    },
    {
      feature: "Múltiplos PCs",
      a1: { text: "Instalação em vários PCs", icon: <CheckCircle className="w-4 h-4" />, available: true },
      a3: { text: "Uso em qualquer PC", icon: <CheckCircle className="w-4 h-4" />, available: true }
    },
    {
      feature: "Segurança",
      a1: { text: "Proteção por senha", icon: <Shield className="w-4 h-4" />, available: true },
      a3: { text: "Hardware criptográfico", icon: <Shield className="w-4 h-4" />, available: true }
    }
  ];

  const technicalSpecs = [
    {
      title: "Certificado A1",
      subtitle: "Arquivo Digital",
      icon: <HardDrive className="w-8 h-8 text-primary" />,
      details: [
        "Formato: Arquivo .pfx protegido por senha",
        "Instalação: Direta no computador/dispositivo",
        "Criptografia: RSA 2048 bits ou superior",
        "Compatibilidade: Windows, Mac, Linux",
        "Backup: Necessário backup seguro do arquivo"
      ],
      ideal: "Ideal para empresas com uso centralizado em poucos computadores"
    },
    {
      title: "Certificado A3", 
      subtitle: "Hardware Criptográfico",
      icon: <CreditCard className="w-8 h-8 text-accent" />,
      details: [
        "Formato: Token USB ou Smart Card",
        "Criptografia: Hardware dedicado inviolável",
        "Portabilidade: Uso em qualquer computador",
        "Driver: Instalação simples do software",
        "Segurança: Impossível extrair chave privada"
      ],
      ideal: "Ideal para empresas com múltiplos usuários e alta mobilidade"
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Especificações Técnicas
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Entenda as diferenças técnicas entre as modalidades A1 e A3 
            para fazer a escolha mais adequada para sua empresa
          </p>
        </div>

        {/* Comparação detalhada */}
        <Card className="p-8 mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
            Comparação Técnica Detalhada
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-4 px-2 font-semibold text-foreground">Característica</th>
                  <th className="text-center py-4 px-4 font-semibold text-primary">
                    <Badge variant="secondary" className="bg-primary/10 text-primary">A1</Badge>
                  </th>
                  <th className="text-center py-4 px-4 font-semibold text-accent">
                    <Badge variant="secondary" className="bg-accent/10 text-accent">A3</Badge>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-4 px-2 font-medium text-foreground">{item.feature}</td>
                    <td className="py-4 px-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <span className={item.a1.available ? "text-primary" : "text-muted-foreground"}>
                          {item.a1.icon}
                        </span>
                        <span className="text-sm">{item.a1.text}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <span className={item.a3.available ? "text-accent" : "text-muted-foreground"}>
                          {item.a3.icon}
                        </span>
                        <span className="text-sm">{item.a3.text}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Especificações detalhadas */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {technicalSpecs.map((spec, index) => (
            <Card key={index} className="p-8 hover:shadow-medium transition-all duration-300">
              <div className="flex items-center space-x-4 mb-6">
                {spec.icon}
                <div>
                  <h3 className="text-xl font-bold text-foreground">{spec.title}</h3>
                  <p className="text-muted-foreground">{spec.subtitle}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {spec.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{detail}</span>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />
              
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm font-medium text-foreground mb-1">Recomendação:</p>
                <p className="text-sm text-muted-foreground">{spec.ideal}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Suporte técnico */}
        <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <div className="text-center">
            <Smartphone className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Suporte Técnico Especializado
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-3xl mx-auto">
              Nossa equipe oferece orientação técnica completa para instalação, 
              configuração e uso do certificado digital em diferentes sistemas operacionais.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Instalação Assistida</h4>
                <p className="text-sm text-muted-foreground">Configuração completa do certificado</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Database className="w-8 h-8 text-accent" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Backup & Segurança</h4>
                <p className="text-sm text-muted-foreground">Orientações sobre backup seguro</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-8 h-8 text-success" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Suporte Contínuo</h4>
                <p className="text-sm text-muted-foreground">Atendimento durante toda validade</p>
              </div>
            </div>
<a href="https://wa.me/553231980374?text=Olá,+gostaria+de+solicitar+uma+orientação+tecnica+para+instalação,+configuração+e/ou+uso+do+certificado+digital." target="_blank" rel="noopener noreferrer">
            <Button variant="cta" size="lg">
              Solicitar Orientação Técnica
            </Button>
            </a>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default TechnicalSection;