import { useState, type ReactElement } from "react";
import { FileText, ShieldCheck, Cookie, LockKeyhole, ChevronRight, Info } from "lucide-react";

type LegalTab = "terms" | "privacy" | "cookies" | "security";

const tabs: { id: LegalTab; label: string; description: string; icon: typeof FileText }[] = [
  { id: "terms", label: "Termos de serviço", description: "Regras para utilização deste site e dos materiais ORVEX.", icon: FileText },
  { id: "privacy", label: "Política de privacidade", description: "Como informações podem ser tratadas ao visitar o site.", icon: ShieldCheck },
  { id: "cookies", label: "Cookies", description: "Informações sobre cookies e tecnologias semelhantes.", icon: Cookie },
  { id: "security", label: "Segurança e downloads", description: "Cuidados para obter e utilizar arquivos ORVEX.", icon: LockKeyhole },
];

function Terms() {
  return <div className="legal-document">
    <p className="legal-lead">Estas condições explicam as regras gerais de utilização do site institucional do ORVEX Browser. Ao navegar pelo site, você concorda em respeitar estas condições.</p>
    <h3>1. Sobre o ORVEX</h3><p>ORVEX Browser é um navegador para desktop desenvolvido pela Orvex Company & Entertainment. Este site apresenta o projeto, seus recursos, novidades e, quando disponibilizado, links para versões oficiais do software.</p>
    <h3>2. Uso permitido</h3><p>Você pode acessar o site para conhecer o projeto, consultar informações e utilizar os recursos disponibilizados. Não é permitido tentar comprometer o funcionamento do site, distribuir código malicioso por meio dele, realizar engenharia social ou utilizar seus conteúdos para atividades ilegais.</p>
    <h3>3. Disponibilidade e alterações</h3><p>O site e o software podem receber alterações, atualizações ou períodos de indisponibilidade. Recursos descritos como em desenvolvimento não representam funcionalidades já disponíveis. As informações de versão e compatibilidade serão apresentadas quando forem confirmadas.</p>
    <h3>4. Propriedade intelectual</h3><p>Os elementos de identidade visual, textos e materiais próprios do ORVEX pertencem aos respectivos titulares do projeto, salvo indicação em contrário. Marcas e serviços de terceiros pertencem aos seus respectivos proprietários.</p>
    <h3>5. Software e condições adicionais</h3><p>Quando uma versão para download for publicada, ela poderá vir acompanhada de licença ou condições específicas de uso. Em caso de divergência, as condições apresentadas junto àquela versão deverão ser consultadas.</p>
    <h3>6. Links de terceiros</h3><p>O site poderá apresentar links para páginas externas. Esses destinos são mantidos por terceiros e possuem suas próprias regras e políticas. A presença de um link não significa endosso ou controle sobre o conteúdo externo.</p>
    <h3>7. Limitação de responsabilidade</h3><p>As informações do site são fornecidas para fins informativos e podem ser atualizadas. Na extensão permitida pela legislação aplicável, o projeto não garante disponibilidade ininterrupta ou ausência absoluta de erros. Nada nestes termos limita direitos que não possam ser afastados por lei.</p>
    <h3>8. Atualizações destes termos</h3><p>Estes termos podem ser revisados para refletir mudanças no site ou no projeto. A versão publicada nesta página será a referência atual. Consulte esta seção periodicamente.</p>
  </div>;
}

function Privacy() {
  return <div className="legal-document">
    <p className="legal-lead">Esta política descreve, em linguagem simples, considerações de privacidade para o site institucional do ORVEX. Ela não substitui a política específica que deverá acompanhar o aplicativo quando seus recursos e serviços estiverem definidos.</p>
    <h3>1. Informações fornecidas por você</h3><p>A Central de Suporte possui um formulário que transmite o relato para a equipe ORVEX por meio de uma API no servidor. O conteúdo enviado inclui o tipo de problema e a descrição informada. Se você preencher o campo opcional, seu e-mail será utilizado somente para permitir uma resposta ao pedido. O formulário também envia a identificação técnica do navegador para ajudar no diagnóstico. Não inclua senhas, dados financeiros ou informações pessoais sensíveis.</p>
    <h3>2. Dados técnicos de acesso</h3><p>Ao enviar o formulário, a infraestrutura de hospedagem pode processar dados técnicos da solicitação, como endereço IP, data e hora, para operação, segurança e prevenção de abuso. O serviço de envio de e-mails utilizado pela API também processa os dados necessários para entregar a mensagem. A disponibilidade, retenção e uso de registros seguem as configurações e políticas dos respectivos fornecedores.</p>
    <h3>3. Cookies e tecnologias semelhantes</h3><p>O código atual do site não implementa intencionalmente cookies próprios de publicidade, perfilamento ou análise de audiência. Serviços externos incorporados futuramente, ou a infraestrutura de hospedagem, podem ter práticas próprias; qualquer inclusão relevante deverá ser refletida nesta política.</p>
    <h3>4. Finalidades e compartilhamento</h3><p>Os relatos enviados são utilizados para receber, analisar e responder a solicitações de suporte. O conteúdo é encaminhado ao endereço privado de atendimento do projeto por meio do provedor de envio de e-mail. Provedores de hospedagem e envio podem processar dados técnicos necessários à prestação e segurança dos serviços, conforme suas próprias políticas. O formulário não foi criado para publicidade ou venda de dados.</p>
    <h3>5. Segurança e retenção</h3><p>A API valida os campos recebidos e aplica proteções básicas contra envios automatizados e excesso de tentativas. As mensagens são encaminhadas ao canal de suporte e podem permanecer na caixa de e-mail de atendimento conforme as configurações dessa conta. Os provedores de infraestrutura podem manter registros conforme suas políticas. Nenhum serviço conectado à internet pode garantir segurança absoluta.</p>
    <h3>6. Seus direitos</h3><p>Quando a legislação de proteção de dados for aplicável, você poderá ter direitos como confirmação de tratamento, acesso, correção, informação sobre compartilhamento e eliminação de dados, conforme as hipóteses legais. Para exercer direitos, será necessário disponibilizar um canal de contato válido do responsável pelo projeto.</p>
    <h3>7. Aplicativo ORVEX Browser</h3><p>Esta política trata do site de apresentação e download. Ela não descreve de forma completa os dados que o navegador poderá processar no dispositivo, como histórico, favoritos, downloads, permissões ou dados de navegação. Esses pontos deverão ser documentados em uma política própria antes da distribuição pública do aplicativo.</p>
    <h3>8. Alterações</h3><p>Esta política poderá ser atualizada quando o site passar a utilizar novos serviços ou recursos. A data de revisão deverá ser atualizada a cada alteração material.</p>
  </div>;
}

function Cookies() {
  return <div className="legal-document">
    <p className="legal-lead">O site foi estruturado para funcionar sem exigir cookies próprios de publicidade ou personalização.</p>
    <h3>Cookies essenciais</h3><p>O código atual não cria intencionalmente cookies próprios para login, carrinho, preferências ou análise. O provedor de hospedagem ou serviços de infraestrutura podem utilizar tecnologias técnicas necessárias à entrega e proteção do site.</p>
    <h3>Conteúdo externo</h3><p>O site carrega fontes hospedadas pelo Google Fonts. Ao solicitar esses arquivos, o navegador se conecta à infraestrutura do fornecedor, que pode receber dados técnicos da solicitação e aplicar suas próprias políticas.</p>
    <h3>Como controlar</h3><p>Você pode configurar o navegador para bloquear ou remover cookies. O bloqueio de cookies técnicos eventualmente utilizados pela infraestrutura pode afetar o funcionamento de determinados serviços. Consulte também as configurações de privacidade do navegador que estiver utilizando.</p>
    <h3>Atualizações</h3><p>Se forem adicionadas ferramentas de métricas, publicidade, vídeos incorporados ou outros serviços que utilizem cookies, esta seção deverá ser atualizada e os mecanismos de consentimento necessários serão implementados antes da ativação, quando exigidos.</p>
  </div>;
}

function Security() {
  return <div className="legal-document">
    <p className="legal-lead">A segurança é importante para o ORVEX. Siga estas orientações ao consultar o projeto e, futuramente, ao instalar o navegador.</p>
    <h3>1. Fontes oficiais</h3><p>Baixe o ORVEX somente por meio dos canais oficiais que forem divulgados nesta página. Evite instaladores enviados por desconhecidos, links encurtados ou páginas que imitem a identidade do projeto.</p>
    <h3>2. Verificação do arquivo</h3><p>Quando o download público estiver disponível, a página deverá informar versão, sistema compatível, tamanho do arquivo e, quando publicado, hash de verificação e assinatura digital. Confira essas informações antes de executar o instalador.</p>
    <h3>3. Avisos do sistema</h3><p>Não ignore alertas do Windows ou de ferramentas de segurança. Se o arquivo apresentar editor desconhecido, assinatura inválida ou comportamento inesperado, interrompa a instalação e aguarde esclarecimentos em um canal oficial.</p>
    <h3>4. Comunicação de problemas</h3><p>Se identificar um link suspeito, arquivo adulterado ou vulnerabilidade relacionada ao projeto, não compartilhe dados sensíveis publicamente. Um canal de contato de segurança deverá ser divulgado pelo responsável antes da distribuição pública.</p>
    <h3>5. Estado atual</h3><p>O instalador público ainda está em preparação. Portanto, não há arquivo oficial de instalação disponível por esta página neste momento. Não utilize cópias não verificadas.</p>
  </div>;
}

const documents: Record<LegalTab, () => ReactElement> = { terms: Terms, privacy: Privacy, cookies: Cookies, security: Security };

export default function LegalCenter() {
  const [activeTab, setActiveTab] = useState<LegalTab>("terms");
  const ActiveDocument = documents[activeTab];
  const active = tabs.find((tab) => tab.id === activeTab)!;

  return <section className="legal-section section-wrap" id="informacoes">
    <div className="legal-heading">
      <div><div className="eyebrow">06&nbsp;&nbsp; INFORMAÇÕES E POLÍTICAS</div><h2>Transparência em<br /><span>cada detalhe.</span></h2></div>
      <p>Consulte as condições de uso, informações de privacidade e orientações de segurança relacionadas ao site ORVEX.</p>
    </div>
    <div className="legal-layout">
      <div className="legal-tabs" role="tablist" aria-label="Documentos e informações">
        {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" role="tab" id={`tab-${id}`} aria-selected={activeTab === id} aria-controls="legal-panel" className={activeTab === id ? "legal-tab active" : "legal-tab"} onClick={() => setActiveTab(id)}>
          <Icon size={18} /><span>{label}</span><ChevronRight size={16} className="legal-tab-arrow" />
        </button>)}
        <div className="legal-side-note"><Info size={16} /><span>Documentos informativos. Leia também os avisos específicos apresentados junto a cada versão do software.</span></div>
      </div>
      <div className="legal-panel" id="legal-panel" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
        <div className="legal-panel-head"><div><span className="legal-kicker">CENTRAL DE INFORMAÇÕES</span><h3>{active.label}</h3><p>{active.description}</p></div><span className="legal-version">VERSÃO 1.0</span></div>
        <ActiveDocument />
        <div className="legal-last-updated">Texto inicial para o site institucional • Revisão: 29/11/2026</div>
      </div>
    </div>
  </section>;
}
