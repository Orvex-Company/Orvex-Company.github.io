import { useEffect, useState, type FormEvent } from "react";
import LegalCenter from "./LegalCenter";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Download,
  EyeOff, Gauge, Layers3, Menu, Monitor, Puzzle, ShieldCheck,
  Sparkles, X, Clock3, LifeBuoy, BookOpen, Bug,
  CircleHelp, Send, LoaderCircle, CalendarDays
} from "lucide-react";

const logo = "/assets/orvex-orbital.png";

const features = [
  { icon: <Gauge />, title: "Navegação fluida", description: "Uma interface organizada para você encontrar o que precisa e seguir em frente." },
  { icon: <Layers3 />, title: "Abas e organização", description: "Mantenha suas páginas, favoritos e histórico reunidos em um só lugar." },
  { icon: <EyeOff />, title: "Modo privado", description: "Uma opção de navegação privada para sessões que você prefere manter separadas." },
  { icon: <Puzzle />, title: "Extensões", description: "Uma base preparada para ampliar a experiência com ferramentas adicionais." },
  { icon: <Sparkles />, title: "ORVEX AI", description: "Uma área dedicada à inteligência artificial, ainda em desenvolvimento." },
  { icon: <ShieldCheck />, title: "Controles e ajustes", description: "Acesse configurações e recursos do navegador com poucos cliques." }
];

const faqs = [
  ["O ORVEX Browser já está disponível?", "O navegador possui uma versão funcional em desenvolvimento. O instalador público ainda está sendo preparado e será disponibilizado nesta página quando estiver pronto."],
  ["Para qual sistema ele foi desenvolvido?", "A versão atual do projeto está sendo preparada para Windows. Requisitos e compatibilidade serão informados junto com o instalador."],
  ["Como sei qual arquivo estou baixando?", "Quando o download público for liberado, esta página exibirá a versão, o tamanho do arquivo e as informações necessárias antes do download."],
  ["O ORVEX AI já está disponível?", "O ORVEX AI faz parte dos planos do projeto e continua em desenvolvimento. A página será atualizada quando houver novidades concretas."],
  ["Como posso acompanhar as novidades?", "Consulte a seção de novidades desta página. As informações serão atualizadas conforme novas versões e recursos forem preparados."]
] as const;

function BrowserPreview() {
  return (
    <div className="browser-frame" aria-label="Prévia ilustrativa da interface do ORVEX Browser">
      <div className="browser-top">
        <div className="window-dots"><i /><i /><i /></div>
        <div className="preview-brand"><img src={logo} alt="" /><span>ORVEX <small>BROWSER</small></span></div>
        <div className="preview-controls"><span>−</span><span>□</span><span>×</span></div>
      </div>
      <div className="browser-tab"><span className="tab-dot" /> Nova guia <span className="tab-close">×</span></div>
      <div className="browser-toolbar">
        <span>‹</span><span>›</span><span>↻</span>
        <div className="address"><ShieldCheck size={13} /> Pesquisar ou inserir endereço</div>
        <span className="toolbar-star">☆</span>
      </div>
      <div className="preview-page">
        <div className="preview-time">09:41</div>
        <div className="preview-date">Sua próxima descoberta começa aqui</div>
        <img className="preview-orb" src={logo} alt="" />
        <div className="preview-wordmark">ORVEX</div>
        <div className="preview-tagline">EXPLORE BEYOND LIMITS</div>
        <div className="preview-search"><span>⌕</span> O que você está procurando? <b>↗</b></div>
        <div className="preview-shortcuts">
          <div><span className="shortcut-icon notion-mark" aria-hidden="true">N</span><small>Notion</small></div>
          <div><span className="shortcut-icon"><img src="/assets/icons/youtube.png" alt="" /></span><small>YouTube</small></div>
          <div><span className="shortcut-icon"><img src="/assets/icons/wikipedia.png" alt="" /></span><small>Wikipedia</small></div>
          <div><span className="shortcut-icon shortcut-add">＋</span><small>Adicionar</small></div>
        </div>
      </div>
      <div className="preview-caption"><span className="preview-caption-dot" /> PRÉVIA ILUSTRATIVA DA INTERFACE</div>
    </div>
  );
}

function SupportCenter() {
  const [issueType, setIssueType] = useState("Instalação ou inicialização");
  const [details, setDetails] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState("");
  const [sendStatusType, setSendStatusType] = useState<"success" | "error" | "">("");

  async function sendReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || !details.trim()) return;

    setSending(true);
    setSendStatus("");
    setSendStatusType("");

    try {
      const response = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          issueType,
          details: details.trim(),
          replyEmail: replyEmail.trim(),
          website,
          userAgent: navigator.userAgent
        })
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result?.error || "Não foi possível enviar seu relato agora. Tente novamente mais tarde.");
      }

      setSendStatus("Mensagem enviada com sucesso! A equipe ORVEX recebeu seu relato.");
      setSendStatusType("success");
      setDetails("");
      setReplyEmail("");
      setWebsite("");
    } catch (error) {
      setSendStatus(error instanceof Error ? error.message : "Ocorreu um erro ao enviar. Tente novamente.");
      setSendStatusType("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="support-section section-wrap" id="suporte">
      <div className="support-heading">
        <div>
          <div className="eyebrow">08&nbsp;&nbsp; CENTRAL DE SUPORTE</div>
          <h2>Estamos aqui para<br /><span>ajudar você.</span></h2>
        </div>
        <p>Encontre orientações para acompanhar o projeto, preparar a instalação e identificar problemas comuns do ORVEX Browser.</p>
      </div>

      <div className="support-card-grid">
        <a className="support-card" href="#download">
          <span className="support-card-icon"><BookOpen /></span>
          <span className="support-card-label">GUIA 01</span>
          <h3>Instalação</h3>
          <p>Veja o estado atual da distribuição e saiba onde encontrar o instalador oficial quando ele for publicado.</p>
          <span className="support-card-link">Ver informações <ArrowUpRight size={15} /></span>
        </a>
        <a className="support-card" href="#novidades">
          <span className="support-card-icon"><Clock3 /></span>
          <span className="support-card-label">GUIA 02</span>
          <h3>Atualizações</h3>
          <p>Acompanhe anúncios, mudanças e informações confirmadas sobre as próximas versões.</p>
          <span className="support-card-link">Ver novidades <ArrowUpRight size={15} /></span>
        </a>
        <a className="support-card" href="#faq">
          <span className="support-card-icon"><CircleHelp /></span>
          <span className="support-card-label">GUIA 03</span>
          <h3>Dúvidas comuns</h3>
          <p>Consulte respostas sobre disponibilidade, compatibilidade e recursos em desenvolvimento.</p>
          <span className="support-card-link">Abrir perguntas <ArrowUpRight size={15} /></span>
        </a>
        <a className="support-card" href="#informacoes">
          <span className="support-card-icon"><ShieldCheck /></span>
          <span className="support-card-label">GUIA 04</span>
          <h3>Segurança</h3>
          <p>Confira recomendações para identificar fontes oficiais e evitar instaladores não verificados.</p>
          <span className="support-card-link">Ler orientações <ArrowUpRight size={15} /></span>
        </a>
      </div>

      <div className="support-report">
        <div className="support-report-copy">
          <span className="support-card-icon"><Bug /></span>
          <div className="eyebrow">RELATO DE PROBLEMA</div>
          <h3>Encontrou algo que<br /><span>não está funcionando?</span></h3>
          <p>Envie sua mensagem diretamente à equipe ORVEX. O endereço de atendimento fica protegido no servidor e não é exibido no site.</p>
          <div className="support-privacy-note"><ShieldCheck size={15} /> Não inclua senhas, dados pessoais sensíveis ou informações privadas.</div>
        </div>
        <form className="support-form" onSubmit={sendReport}>
          <label htmlFor="support-type">Tipo de problema</label>
          <select id="support-type" value={issueType} onChange={(event) => setIssueType(event.target.value)} disabled={sending}>
            <option>Instalação ou inicialização</option>
            <option>Navegação ou páginas</option>
            <option>Interface ou aparência</option>
            <option>Desempenho</option>
            <option>Segurança ou download</option>
            <option>Outro assunto</option>
          </select>
          <label htmlFor="support-email">Seu e-mail para resposta <span className="support-optional">(opcional)</span></label>
          <input id="support-email" type="email" value={replyEmail} onChange={(event) => { setReplyEmail(event.target.value); setSendStatus(""); }} placeholder="voce@exemplo.com" maxLength={254} autoComplete="email" disabled={sending} />
          <label htmlFor="support-details">Descreva o que aconteceu</label>
          <textarea id="support-details" value={details} onChange={(event) => { setDetails(event.target.value); setSendStatus(""); }} placeholder="Conte o que você estava fazendo, o que esperava e o que aconteceu..." rows={5} required maxLength={2000} disabled={sending} />
          <div className="support-honeypot" aria-hidden="true">
            <label htmlFor="support-website">Não preencha este campo</label>
            <input id="support-website" name="website" value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" />
          </div>
          <div className="support-form-bottom"><span>{details.length}/2000 caracteres</span><button className="button button-primary" type="submit" disabled={!details.trim() || sending}>{sending ? <><LoaderCircle className="support-spinner" size={16} /> Enviando...</> : <><Send size={16} /> Enviar mensagem</>}</button></div>
          <p className={`support-copy-status ${sendStatusType}`} aria-live="polite">{sendStatus}</p>
          <p className="support-form-privacy">Ao enviar, você concorda que as informações fornecidas sejam usadas para responder ao seu pedido de suporte.</p>
        </form>
      </div>
      <div className="support-contact-note"><LifeBuoy size={17} /><p><b>Canal de atendimento</b><span>Use o formulário acima para falar com a equipe ORVEX. Não é necessário conhecer ou informar o endereço de e-mail de atendimento.</span></p></div>
    </section>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [installerReady, setInstallerReady] = useState(false);
  const installerUrl = "/downloads/ORVEX%20Browser-Setup-1.0.0.exe";

  useEffect(() => {
    let active = true;
    fetch(installerUrl, { method: "HEAD", cache: "no-store" })
      .then((response) => {
        if (active) setInstallerReady(response.ok);
      })
      .catch(() => {
        if (active) setInstallerReady(false);
      });
    return () => { active = false; };
  }, []);

  // Animações de entrada acionadas conforme os elementos entram na tela.
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const targets = document.querySelectorAll<HTMLElement>(
      ".trust-strip, .intro-strip, .features-section, .about-section, .download-section, .updates-section, .faq-section, .support-section, .feature-card, .support-card, .update-card, .faq-item, .download-howto > div"
    );
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("motion-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });

    targets.forEach((element, index) => {
      element.classList.add("motion-reveal");
      if (element.matches(".feature-card, .support-card, .update-card, .faq-item, .download-howto > div")) {
        element.style.setProperty("--motion-delay", `${(index % 4) * 75}ms`);
      }
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="ORVEX Browser — início">
          <img src={logo} alt="" /><span>ORVEX<small>BROWSER</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Navegação principal">
          <a href="#recursos" onClick={closeMenu}>Recursos</a>
          <a href="#sobre" onClick={closeMenu}>Sobre</a>
          <a href="#novidades" onClick={closeMenu}>Novidades</a>
          <a href="#suporte" onClick={closeMenu}>Suporte</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a href="#informacoes" onClick={closeMenu}>Informações</a>
          <a className="nav-download" href="#download" onClick={closeMenu}><Download size={15} /> DOWNLOAD <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="download-quick section-wrap" aria-label="Acesso rápido ao download">
          <div className="download-quick-copy">
            <span className="download-quick-kicker"><Download size={14} /> QUER INSTALAR O ORVEX?</span>
            <strong>Encontre aqui o caminho para baixar o navegador.</strong>
            <small>Confira a disponibilidade do instalador oficial para Windows.</small>
          </div>
          <a className="download-quick-button" href="#download">Ver download e instruções <ArrowRight size={17} /></a>
        </section>

        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> EXPLORE BEYOND LIMITS</div>
            <h1>O futuro da navegação.<br /><span>Tem uma nova órbita.</span></h1>
            <p className="hero-description">Uma experiência desktop com personalidade, interface própria e uma visão em constante evolução. Entre na órbita ORVEX e descubra uma nova forma de explorar a web.</p>
            <div className="hero-actions">
              <a className="button button-primary hero-download-cta" href="#download"><Download size={18} /> COMO BAIXAR O ORVEX</a>
              <a className="button button-ghost" href="#recursos">Explorar recursos <ArrowDown size={16} /></a>
            </div>
            <div className="hero-note"><Monitor size={15} /> Em desenvolvimento para Windows <span>•</span> Orvex Company &amp; Entertainment</div>
          </div>
          <div className="hero-visual">
            <div className="orbital-glow" />
            <div className="floating-chip chip-one"><ShieldCheck size={15} /> Uma experiência própria</div>
            <div className="floating-chip chip-two"><Sparkles size={15} /> ORVEX AI <span>Em desenvolvimento</span></div>
            <BrowserPreview />
          </div>
          <a className="scroll-cue" href="#recursos"><span /> ROLE PARA EXPLORAR</a>
        </section>

        <section className="trust-strip" aria-label="Informações do projeto">
          <div className="section-wrap trust-grid">
            <div><span className="trust-icon"><Monitor /></span><span><b>Desktop</b><small>Foco inicial em Windows</small></span></div>
            <div><span className="trust-icon"><Sparkles /></span><span><b>Identidade própria</b><small>Design ORVEX</small></span></div>
            <div><span className="trust-icon"><Clock3 /></span><span><b>Em evolução</b><small>Projeto em desenvolvimento</small></span></div>
          </div>
        </section>

        <section className="intro-strip"><div className="section-wrap intro-inner">
          <span>01&nbsp;&nbsp; A EXPERIÊNCIA</span><p>Uma nova identidade. Uma experiência feita para ir além.</p>
          <a href="#sobre">Conheça o projeto <ArrowUpRight size={15} /></a>
        </div></section>

        <section className="features-section section-wrap" id="recursos">
          <div className="section-heading"><div><div className="eyebrow">02&nbsp;&nbsp; RECURSOS</div><h2>Tudo no seu lugar.<br /><span>Liberdade para explorar.</span></h2></div>
            <p>Conheça a proposta do ORVEX e os recursos que fazem parte da experiência atual e do desenvolvimento do navegador.</p>
          </div>
          <div className="feature-grid">{features.map((feature, index) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-card-top"><span className="feature-icon">{feature.icon}</span><span className="feature-number">0{index + 1}</span></div>
              <h3>{feature.title}</h3><p>{feature.description}</p><div className="card-line" />
            </article>
          ))}</div>
          <p className="feature-disclaimer">Alguns recursos podem estar em desenvolvimento e sua disponibilidade pode variar conforme a versão.</p>
        </section>

        <section className="about-section" id="sobre"><div className="section-wrap about-grid">
          <div className="about-art"><div className="about-orbit orbit-a" /><div className="about-orbit orbit-b" /><img src={logo} alt="Símbolo orbital do ORVEX" /><span className="art-caption">EXPLORE BEYOND LIMITS</span></div>
          <div className="about-copy"><div className="eyebrow">03&nbsp;&nbsp; SOBRE O ORVEX</div>
            <h2>Uma nova órbita.<br /><span>Um jeito próprio de navegar.</span></h2>
            <p>ORVEX é um navegador para desktop desenvolvido pela Orvex Company & Entertainment. A proposta é unir uma identidade própria a uma experiência familiar, com melhorias contínuas e novos recursos ao longo do desenvolvimento.</p>
            <div className="about-points"><div><Check size={17} /> Interface própria e personalizável</div><div><Check size={17} /> Recursos essenciais em um só lugar</div><div><Check size={17} /> Desenvolvimento contínuo</div></div>
            <a className="text-link" href="#novidades">Acompanhar o projeto <ArrowRight size={16} /></a>
          </div>
        </div></section>

        <section className="download-section section-wrap" id="download">
          <div className="download-card">
            <div className="download-orb"><img src={logo} alt="" /></div>
            <div className="eyebrow"><span className="eyebrow-dot" /> CENTRAL DE DOWNLOAD</div>
            <h2>Sua próxima experiência<br /><span>começa aqui.</span></h2>
            <p>Esta é a página oficial para baixar o ORVEX Browser. Confira o status abaixo: quando o instalador estiver publicado, o botão será liberado para você baixar no Windows.</p>
            <div className="download-howto">
              <div><span>1</span><b>Confira o status</b><small>Veja se o instalador já foi publicado.</small></div>
              <div><span>2</span><b>Clique para baixar</b><small>Use o botão oficial nesta página.</small></div>
              <div><span>3</span><b>Abra o instalador</b><small>Siga as instruções do Windows.</small></div>
            </div>
            <div className="download-status"><span className="status-pulse" /> {installerReady ? "INSTALADOR DISPONÍVEL" : "AGUARDANDO PUBLICAÇÃO DO INSTALADOR"}</div>
            {installerReady ? (
              <a className="button button-primary" href={installerUrl} download="ORVEX Browser-Setup-1.0.0.exe"><Download size={17} /> Baixar ORVEX Browser</a>
            ) : (
              <button className="button button-disabled" disabled aria-disabled="true"><Download size={17} /> Download em preparação</button>
            )}
            <div className="download-details"><div><span>Sistema</span><b>Windows</b></div><div><span>Instalador</span><b>EXE · arquitetura a confirmar</b></div><div><span>Versão</span><b>1.0.0</b></div></div>
            <small className="download-footnote">O botão será ativado quando o instalador oficial estiver na publicação. Não instale arquivos de fontes não oficiais.</small>
          </div>
        </section>

        <section className="updates-section section-wrap" id="novidades">
          <div className="section-heading"><div><div className="eyebrow">05&nbsp;&nbsp; ACOMPANHE O PROJETO</div><h2>O ORVEX chegou.<br /><span>Uma nova jornada começa.</span></h2></div>
            <p>Acompanhe os lançamentos, novidades e melhorias do ORVEX Browser diretamente por aqui.</p>
          </div>
          <article className="update-card update-card-launch"><div className="update-icon"><Sparkles /></div><div className="update-content"><span className="update-label">LANÇAMENTO OFICIAL · ORVEX BROWSER 1.0.0</span><h3>ORVEX Browser lançado para download</h3><p>A primeira versão do ORVEX Browser foi lançada! Este é o início de uma nova etapa para o projeto. Agradecemos a todos que acompanham e apoiam essa jornada.</p><div className="update-date"><CalendarDays size={15} /><span>Data de lançamento: <strong>30 de novembro de 2026</strong></span></div></div><span className="update-state update-state-launched">LANÇADO</span></article>
        </section>

        <LegalCenter />

        <section className="faq-section section-wrap" id="faq">
          <div className="faq-heading"><div className="eyebrow">07&nbsp;&nbsp; DÚVIDAS</div><h2>Tudo o que você<br /><span>quer saber.</span></h2><p>Não encontrou o que procurava? Consulte a Central de Suporte para orientações adicionais.</p></div>
          <div className="faq-list">{faqs.map(([question, answer], index) => (
            <div className="faq-item" key={question}>
              <button onClick={() => setFaqOpen(faqOpen === index ? null : index)} aria-expanded={faqOpen === index}>
                <span>{question}</span><ChevronDown className={faqOpen === index ? "rotated" : ""} size={18} />
              </button>
              {faqOpen === index && <p>{answer}</p>}
            </div>
          ))}</div>
        </section>

        <SupportCenter />
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <a className="brand footer-brand" href="#top"><img src={logo} alt="" /><span>ORVEX<small>BROWSER</small></span></a>
          <p>Explore beyond limits.</p>
          <a href="#top" className="back-top">Voltar ao topo ↑</a>
        </div>
        <div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} ORVEX Browser. Orvex Company &amp; Entertainment.</span><span>Feito para explorar.</span></div>
        <div className="section-wrap footer-legal"><span>ORVEX Browser é desenvolvido pela Orvex Company &amp; Entertainment. Marcas de terceiros pertencem aos seus respectivos proprietários.</span><div><a href="#suporte"><LifeBuoy size={13} /> Suporte</a><a href="#informacoes"><ShieldCheck size={13} /> Termos e privacidade</a></div></div>
      </footer>
    </div>
  );
}
