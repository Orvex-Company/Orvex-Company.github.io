declare const process: { env: Record<string, string | undefined> };

type SupportRequest = {
  issueType?: unknown;
  details?: unknown;
  replyEmail?: unknown;
  website?: unknown;
  userAgent?: unknown;
};

type ApiRequest = {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: SupportRequest | string;
};

type ApiResponse = {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
};

const allowedIssueTypes = new Set([
  "Instalação ou inicialização",
  "Navegação ou páginas",
  "Interface ou aparência",
  "Desempenho",
  "Segurança ou download",
  "Outro assunto"
]);

const recentRequests = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 4;

function getHeader(req: ApiRequest, name: string): string {
  const value = req.headers[name.toLowerCase()];
  return Array.isArray(value) ? value[0] || "" : value || "";
}

function getClientIp(req: ApiRequest): string {
  return getHeader(req, "x-forwarded-for").split(",")[0].trim() || "unknown";
}

function isValidEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (recentRequests.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    recentRequests.set(ip, recent);
    return true;
  }
  recent.push(now);
  recentRequests.set(ip, recent);
  return false;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const origin = getHeader(req, "origin");
  const host = getHeader(req, "x-forwarded-host") || getHeader(req, "host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return res.status(403).json({ error: "Origem da solicitação não permitida." });
      }
    } catch {
      return res.status(403).json({ error: "Origem da solicitação inválida." });
    }
  }

  let body: SupportRequest;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  } catch {
    return res.status(400).json({ error: "Não foi possível interpretar os dados enviados." });
  }

  // Campo invisível usado como proteção simples contra envios automatizados.
  if (typeof body.website === "string" && body.website.trim()) {
    return res.status(200).json({ ok: true });
  }

  const issueType = typeof body.issueType === "string" ? body.issueType : "";
  const details = typeof body.details === "string" ? body.details.trim() : "";
  const replyEmail = typeof body.replyEmail === "string" ? body.replyEmail.trim() : "";
  const userAgent = typeof body.userAgent === "string" ? body.userAgent.slice(0, 300) : "Não informado";

  if (!allowedIssueTypes.has(issueType)) {
    return res.status(400).json({ error: "Selecione um tipo de assunto válido." });
  }
  if (details.length < 10 || details.length > 2000) {
    return res.status(400).json({ error: "A descrição deve ter entre 10 e 2.000 caracteres." });
  }
  if (replyEmail && !isValidEmail(replyEmail)) {
    return res.status(400).json({ error: "Informe um e-mail válido ou deixe o campo em branco." });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: "Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente novamente." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.ORVEX_SUPPORT_TO;
  const sender = process.env.ORVEX_SUPPORT_FROM;

  if (!apiKey || !recipient || !sender) {
    console.error("ORVEX support email is not configured on the server.");
    return res.status(503).json({ error: "O canal de suporte ainda está sendo configurado. Tente novamente mais tarde." });
  }

  const text = [
    "Novo relato recebido pela Central de Suporte ORVEX",
    "",
    `Assunto: ${issueType}`,
    `E-mail para resposta: ${replyEmail || "Não informado"}`,
    `Navegador/dispositivo: ${userAgent}`,
    "",
    "Descrição do problema:",
    details
  ].join("\n");

  try {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        ...(replyEmail ? { reply_to: replyEmail } : {}),
        subject: `[ORVEX Suporte] ${issueType}`,
        text
      })
    });

    if (!emailResponse.ok) {
      const providerError = await emailResponse.text();
      console.error("ORVEX support email provider error:", providerError.slice(0, 1000));
      return res.status(502).json({ error: "Não foi possível entregar sua mensagem agora. Tente novamente mais tarde." });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("ORVEX support email request failed:", error);
    return res.status(502).json({ error: "Falha de conexão ao enviar a mensagem. Tente novamente mais tarde." });
  }
}
