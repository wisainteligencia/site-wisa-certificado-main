import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, Building2, Factory, ShoppingCart } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Carlos Eduardo Silva",
      role: "Diretor Financeiro",
      company: "TechSolutions Ltda",
      content: "A implementação do certificado digital e-CNPJ revolucionou nossos processos. Reduzimos 60% do tempo gasto com documentações e eliminamos completamente os deslocamentos para cartórios. O retorno sobre investimento foi imediato.",
      rating: 5,
      segment: "Tecnologia",
      icon: <Building2 className="w-6 h-6" />
    },
    {
      name: "Marina Fernandes",
      role: "Gerente Administrativa", 
      company: "Indústria Metalúrgica Santos",
      content: "O atendimento da Wisa foi excepcional. Nos orientaram sobre a melhor modalidade A3 para nossa operação e o processo de emissão foi muito mais rápido que esperávamos. Segurança jurídica total para nossas operações.",
      rating: 5,
      segment: "Indústria",
      icon: <Factory className="w-6 h-6" />
    },
    {
      name: "Roberto Almeida",
      role: "Sócio-Proprietário",
      company: "Comércio Digital ABC",
      content: "Com o certificado A1, conseguimos automatizar assinaturas de contratos e documentos fiscais. A economia operacional mensal supera R$ 3.000 considerando tempo da equipe e custos de deslocamento eliminados.",
      rating: 5,
      segment: "Comércio",
      icon: <ShoppingCart className="w-6 h-6" />
    }
  ];

  const stats = [
    { value: "500+", label: "Empresas Atendidas" },
    { value: "98%", label: "Satisfação dos Clientes" },
    { value: "24h", label: "Prazo Médio de Emissão" },
    { value: "60%", label: "Redução em Burocracias" }
  ];

  return (
    <section id="depoimentos" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Resultados Comprovados
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Empresas que confiaram na Wisa Consultoria para implementação 
            de certificação digital e transformaram seus processos
          </p>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center border-primary/20 hover:shadow-medium transition-all duration-300">
              <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Depoimentos */}
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 hover:shadow-medium transition-all duration-300 relative">
              <Quote className="w-8 h-8 text-primary/30 absolute top-4 right-4" />
              
              <div className="flex items-center space-x-3 mb-6">
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                  ))}
                </div>
                <Badge variant="secondary" className="text-xs">
                  {testimonial.segment}
                </Badge>
              </div>

              <blockquote className="text-muted-foreground mb-6 italic leading-relaxed">
                "{testimonial.content}"
              </blockquote>

              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white">
                  {testimonial.icon}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  <div className="text-sm text-primary font-medium">{testimonial.company}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Case study em destaque */}
        <Card className="mt-12 p-8 bg-gradient-to-r from-success/5 to-primary/5 border-success/30">
          <div className="text-center">
            <Badge className="bg-success text-success-foreground mb-4">
              Case de Sucesso
            </Badge>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Empresa Reduz 70% dos Custos com Processos Documentais
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-4xl mx-auto">
              Indústria de médio porte implementou certificado A3 e eliminou R$ 8.500 mensais 
              em custos operacionais com cartórios, impressões e deslocamentos da equipe administrativa.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-success">R$ 8.500</div>
                <div className="text-sm text-muted-foreground">Economia Mensal</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">70%</div>
                <div className="text-sm text-muted-foreground">Redução de Tempo</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">100%</div>
                <div className="text-sm text-muted-foreground">Digital</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-warning">0</div>
                <div className="text-sm text-muted-foreground">Deslocamentos</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default TestimonialsSection;