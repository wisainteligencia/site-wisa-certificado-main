import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Shield,
  FileText,
  Eye,
  Facebook,
  Instagram,
  Linkedin
} from "lucide-react";
import logoWisa from "@/assets/logo-wisa.png";

interface FooterProps {
  onOpenPrivacy?: () => void;
}

const Footer = ({ onOpenPrivacy }: FooterProps) => {
  return (
    <footer id="contato" className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Informações da empresa */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <img
                src={logoWisa}
                alt="Wisa Consultoria"
                className="h-8 w-auto"
              />
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Especialistas em certificação digital ICP-Brasil.
              Transformamos processos burocráticos em soluções digitais
              seguras e juridicamente válidas.
            </p>

            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">Autorizada ICP-Brasil</span>
            </div>
          </div>

          {/* Contato */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Contato</h3>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">(32)3198-0374</p>
                  <p className="text-sm text-muted-foreground">Comercial</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="font-medium">(32)98519-6319</p>
                  <p className="text-sm text-muted-foreground">WhatsApp</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">
                    wisa@wisaconsultoriaesistemas.com.br
                  </p>
                  <p className="text-sm text-muted-foreground">E-mail principal</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="font-medium">
                    suporte@wisaconsultoriaesistemas.com.br
                  </p>
                  <p className="text-sm text-muted-foreground">Suporte técnico</p>
                </div>
              </div>
            </div>
          </div>

          {/* Endereço e Horário */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Localização</h3>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">São João del Rei</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="font-medium">Horário de Atendimento</p>
                  <p className="text-sm text-muted-foreground">
                    Segunda a Sexta: 9h às 18h
                    <br />
                    Sábados: 9h às 12h
                    <br />
                    Domingos: Fechado
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Links úteis */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Links Úteis</h3>

            <div className="space-y-3">
              <a
                href="#servicos"
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <span>Nossos Serviços</span>
              </a>
              <a
                href="#como-funciona"
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <span>Como Funciona</span>
              </a>
              <a
                href="#depoimentos"
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <span>Depoimentos</span>
              </a>

              {/* Política de Privacidade abre modal */}
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="flex items-center space-x-2 text-left text-muted-foreground hover:text-primary transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>Política de Privacidade</span>
              </button>
            
            </div>

            {/* Redes sociais */}
            <div className="pt-4">
              <p className="text-sm font-medium mb-3">Siga-nos</p>
              <div className="flex space-x-3">
                <a
                  href="https://www.facebook.com/wisa.consultoriaedigial"
                  className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/wisaconsultoria/"
                  className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Rodapé inferior */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">
            © 2026 Wisa Consultoria & Sistemas. Todos os direitos reservados.
          </div>

          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-muted-foreground">
            <span>CNPJ: 37.260.065/0001-86</span>
            <span>Certificação ICP-Brasil</span>
            <span>A melhor escolha para a sua empresa!</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;