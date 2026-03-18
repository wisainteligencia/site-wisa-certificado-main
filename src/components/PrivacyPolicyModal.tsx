import React from "react";

interface PrivacyPolicyModalProps {
    open: boolean;
    onClose: () => void;
}

const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
    open,
    onClose,
}) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-secondary text-secondary-foreground max-w-3xl w-full mx-4 rounded-lg shadow-lg max-h-[80vh] flex flex-col">
                <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                    <h2 className="text-lg font-bold">Política de Privacidade</h2>
                    <button
                        onClick={onClose}
                        className="text-muted-foreground hover:text-primary text-xl leading-none"
                    >
                        ×
                    </button>
                </div>

                <div className="px-6 py-4 overflow-y-auto space-y-4 text-sm text-muted-foreground">
                    <p>
                        1. Introdução e Escopo
                        A Wisa Inteligência para Negócios, pessoa jurídica de direito privado, inscrita no CNPJ nº 37.260.065/0001-86, atuante nos segmentos de consultoria, inteligência para negócios, sistemas, tecnologia e serviços digitais, valoriza a privacidade, a proteção dos dados pessoais e a transparência no relacionamento com seus clientes, usuários, parceiros e colaboradores.
                        Esta Política de Privacidade tem por objetivo demonstrar, de forma clara e acessível, como ocorre a coleta, utilização, armazenamento, compartilhamento e proteção dos dados pessoais, em conformidade com a Lei Geral de Proteção de Dados Pessoais – LGPD (Lei nº 13.709/2018), aplicando-se a todos os sites institucionais, sistemas, plataformas digitais, aplicações, formulários e serviços prestados pela Wisa Inteligência para Negócios.
                        Ao utilizar nossos serviços ou acessar nossos canais digitais, o titular declara estar ciente e de acordo com os termos desta Política.

                        2. Conceitos e Definições
                        Para fins desta Política, aplicam-se as seguintes definições, nos termos da LGPD:
                        Dados Pessoais: informações relacionadas a pessoa natural identificada ou identificável.
                        Dados Pessoais Sensíveis: dados sobre origem racial ou étnica, convicção religiosa, opinião política, filiação sindical, dados referentes à saúde, vida sexual, genéticos ou biométricos.
                        Titular: pessoa natural a quem se referem os dados pessoais.
                        Controlador: a Wisa Inteligência para Negócios, responsável pelas decisões referentes ao tratamento de dados pessoais.
                        Operador: pessoa natural ou jurídica que realiza o tratamento de dados em nome do controlador.
                        Tratamento: toda operação realizada com dados pessoais, como coleta, uso, acesso, armazenamento, compartilhamento, eliminação, entre outros.

                        3. Princípios do Tratamento de Dados
                        O tratamento de dados pessoais pela Wisa observa rigorosamente os princípios previstos no art. 6º da LGPD, incluindo, mas não se limitando a:
                        Finalidade
                        Adequação
                        Necessidade
                        Livre acesso
                        Qualidade dos dados
                        Transparência
                        Segurança
                        Prevenção
                        Não discriminação
                        Responsabilização e prestação de contas

                        4. Tipos de Dados Pessoais Coletados
                        A Wisa poderá coletar os seguintes dados pessoais, conforme a interação do titular com seus serviços:
                        4.1 Dados de Identificação e Contato
                        Nome completo
                        Endereço de e-mail
                        Número de telefone
                        Endereço profissional ou residencial, quando necessário
                        4.2 Dados Profissionais e Empresariais
                        Empresa ou organização vinculada
                        Cargo ou função
                        Segmento de atuação
                        Informações comerciais necessárias à prestação dos serviços
                        4.3 Dados de Navegação e Tecnológicos
                        Endereço IP
                        Data e hora de acesso
                        Tipo de navegador e dispositivo
                        Páginas acessadas e interações nos sites e plataformas
                        4.4 Dados Financeiros
                        Informações estritamente necessárias para faturamento, cobrança e processamento de pagamentos, quando aplicável.
                        A Wisa não realiza o tratamento de dados pessoais sensíveis, salvo quando estritamente necessário e mediante base legal adequada.

                        5. Finalidade do Tratamento dos Dados
                        Os dados pessoais coletados poderão ser utilizados para as seguintes finalidades:
                        Prestação, gestão e aprimoramento dos serviços de consultoria, tecnologia e inteligência para negócios
                        Comunicação institucional, comercial e operacional
                        Atendimento, suporte técnico e relacionamento com o cliente
                        Cumprimento de obrigações contratuais e legais
                        Análise de desempenho, melhoria de experiência do usuário e segurança dos sistemas
                        Prevenção a fraudes e incidentes de segurança
                        Cumprimento de determinações legais, regulatórias ou judiciais

                        6. Base Legal para o Tratamento
                        O tratamento de dados pessoais realizado pela Wisa está fundamentado nas bases legais previstas nos arts. 7º e 11 da LGPD, incluindo, conforme o caso:
                        Execução de contrato ou de procedimentos preliminares
                        Cumprimento de obrigação legal ou regulatória
                        Legítimo interesse do controlador
                        Consentimento do titular, quando exigido
                        Exercício regular de direitos em processos administrativos, judiciais ou arbitrais

                        7. Compartilhamento de Dados com Terceiros
                        A Wisa não comercializa dados pessoais. O compartilhamento poderá ocorrer apenas quando necessário e nas seguintes hipóteses:
                        Com fornecedores e parceiros que atuem como operadores de dados, para viabilizar a prestação dos serviços (ex.: hospedagem, meios de pagamento, ferramentas tecnológicas), sempre sob obrigações contratuais de confidencialidade e segurança
                        Para cumprimento de obrigações legais ou regulatórias
                        Mediante ordem judicial ou requisição de autoridade competente

                        8. Armazenamento e Segurança da Informação
                        Os dados pessoais são armazenados em ambientes seguros, físicos ou digitais, adotando-se medidas técnicas, administrativas e organizacionais adequadas para protegê-los contra acessos não autorizados, perdas, vazamentos, alterações ou qualquer forma de tratamento inadequado ou ilícito.
                        As medidas incluem, entre outras:
                        Controle de acesso restrito
                        Criptografia e proteção de dados sensíveis
                        Monitoramento de sistemas
                        Treinamento contínuo de colaboradores

                        9. Retenção e Eliminação dos Dados
                        Os dados pessoais serão mantidos apenas pelo período necessário para cumprir as finalidades para as quais foram coletados, respeitando prazos legais, contratuais e regulatórios. Após esse período, os dados serão eliminados ou anonimizados, quando possível.

                        10. Direitos dos Titulares de Dados
                        Nos termos do art. 18 da LGPD, o titular poderá, a qualquer tempo, mediante requisição:
                        Confirmar a existência de tratamento
                        Acessar seus dados pessoais
                        Solicitar correção de dados incompletos, inexatos ou desatualizados
                        Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos
                        Solicitar a portabilidade dos dados
                        Solicitar a eliminação dos dados tratados com base no consentimento
                        Obter informações sobre compartilhamento de dados
                        Revogar o consentimento, quando aplicável

                        11. Canal de Atendimento LGPD
                        Para exercer seus direitos ou esclarecer dúvidas relacionadas a esta Política ou ao tratamento de dados pessoais, o titular poderá entrar em contato pelos seguintes canais:
                        Wisa Inteligência para Negócios
                        E-mail: wisa@wisaconsultoriaesistemas.com.br
                        As solicitações serão analisadas e respondidas dentro dos prazos legais.

                        12. Uso de Cookies e Tecnologias Similares
                        Os ambientes digitais da Wisa poderão utilizar cookies e tecnologias similares para melhorar a navegação, desempenho e experiência do usuário. O titular poderá, a qualquer momento, gerenciar as permissões de cookies diretamente em seu navegador.

                        13. Alterações desta Política de Privacidade
                        Esta Política poderá ser atualizada a qualquer tempo para refletir mudanças legais, regulatórias ou operacionais. Recomenda-se a revisão periódica deste documento. Alterações relevantes serão comunicadas pelos canais oficiais da Wisa.

                        14. Legislação Aplicável e Foro
                        Esta Política é regida pelas leis da República Federativa do Brasil, especialmente pela Lei nº 13.709/2018 (LGPD). Fica eleito o foro do domicílio do titular ou, na ausência, o foro da sede da Wisa Inteligência para Negócios, para dirimir quaisquer controvérsias relacionadas a este documento.

                        Wisa Inteligência para Negócios
                        CNPJ: 37.260.065/0001-86
                    </p>
                    {/* resto do conteúdo */}
                </div>

                <div className="px-6 py-4 border-t border-border flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
                    >
                        Fechar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicyModal;