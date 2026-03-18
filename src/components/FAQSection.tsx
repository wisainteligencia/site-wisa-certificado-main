import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, MessageCircle } from "lucide-react";

const FAQSection = () => {
  const faqs = [
    {
      question: "Como obter o certificado digital e-CNPJ?",
      answer: "O processo é simples: 1) Entre em contato conosco para orientação sobre qual tipo escolher; a sua compra pode ser feita direto com nossos atentendes; 2) Prepare a documentação necessária (CNPJ, contrato social, documentos do responsável (por ser videoconferência, é imprescindível ter a cnh), endereço completo com CEP); 3) Após recebermos sua documentação, nosso time de técnico entrará em contato para agendar um atendimento por videoconferência para validação biométrica; 4) Receba seu certificado em até 24h após aprovação, com auxilio para instalação."
    },
    {
      question: "Qual o prazo típico para emissão?",
      answer: "Com documentação completa, o prazo médio é de 24 horas úteis após a validação biométrica. Em casos urgentes, oferecemos emissão expressa no mesmo dia mediante consulta de disponibilidade e taxa adicional."
    },
    {
      question: "Qual a validade do certificado e como renovar?",
      answer: "Certificados A1 têm validade de 1 ano, A3 pode ter 1, 2 ou 3 anos conforme sua escolha. A renovação deve ser feita antes do vencimento através do mesmo processo. Enviamos lembretes 60, 30 e 15 dias antes do vencimento."
    },
    {
      question: "Posso usar o certificado em sistemas diferentes?",
      answer: "Sim. O certificado e-CNPJ A1 funciona no computador onde foi instalado, compatível com Windows, Mac e Linux. O A3 (token/cartão) funciona em qualquer computador com driver instalado, oferecendo total mobilidade entre diferentes sistemas e locais (antes de efetuar a compra, falar com a WiSa para vermos o melhor certificado para o seu sistema."
    },
    {
      question: "O que acontece se eu perder o token A3?",
      answer: "O token A3 possui PIN de segurança que bloqueia após tentativas incorretas. Em caso de perda, entrar em contato para saber os procedimentos e se é possível fazer a revogação e um novo certificado deve ser emitido. Recomendamos sempre manter backup dos drivers."
    },
    {
      question: "Atendimento por videoconferência tem a mesma validade?",
      answer: "Sim, completamente. A videoconferência é regulamentada pelo ICP-Brasil e tem exatamente a mesma validade jurídica que o atendimento presencial. O processo é mais ágil e elimina necessidade de deslocamento, mantendo toda segurança necessária."
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Tire suas principais dúvidas sobre certificado digital e-CNPJ
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left hover:text-primary transition-colors">
                    <div className="flex items-start space-x-3">
                      <HelpCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <span>{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="pl-8 pr-4">
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>

          {/* CTA de suporte */}
          <Card className="mt-8 p-8 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
            <div className="text-center">
              <MessageCircle className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Ainda tem dúvidas?
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Nossa equipe especializada está pronta para esclarecer todas suas questões
                sobre certificação digital e orientar sobre a melhor solução para sua empresa.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="cta"
                  size="lg"
                  onClick={() => window.open('https://wa.me/553231980374', '_blank')}
                >
                  Falar com Especialista
                </Button>
                <Button 
                  variant="cta"
                  size="lg"
                  onClick={() => window.open('https://wa.me/553231980374', '_blank')}
                >
                  WhatsApp: (32) 3198-0374
                </Button>
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                Atendimento: Segunda a Sexta, 9h às 18h | Sábados, 9h às 12h
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;