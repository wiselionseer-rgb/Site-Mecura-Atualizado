import fs from "fs";
import path from "path";

const SEO_INDEX_CACHE_PATH = "/tmp/mecura-seo-articles-index.json";
const MAX_INDEXED_ARTICLES = 600;
const APP_CONSULTA_URL = "https://mecura.sementesagrada.com/";
const WHATSAPP_URL =
  "https://wa.me/5566996280883?text=Ol%C3%A1!%20Vi%20uma%20mat%C3%A9ria%20no%20Instituto%20Mecura%20e%20gostaria%20de%20orienta%C3%A7%C3%A3o%20sobre%20tratamento%20com%20Cannabis%20Medicinal.";

export const SEO_TOPIC_CONFIG = {
  brasil: {
    key: "brasil",
    label: "Brasil",
    h1: "Notícias de Cannabis Medicinal no Brasil Hoje",
    seoTitle: "Notícias de Cannabis Medicinal no Brasil Hoje | Instituto Mecura",
    metaDescription:
      "Acompanhe em tempo real as notícias de cannabis medicinal no Brasil: ANVISA, decisões judiciais, farmácias, associações, SUS e avanços clínicos.",
    intro:
      "Cobertura nacional atualizada sobre acesso à cannabis medicinal, resoluções da ANVISA, decisões dos tribunais brasileiros, políticas estaduais, associações de pacientes e farmácias.",
    clinicalAngle:
      "No Brasil, o tratamento com Cannabis Medicinal é regulamentado pela ANVISA (RDC nº 660/2022 para importação nominal e RDC nº 327/2019 para farmácias) e prescrito por médicos habilitados via telemedicina (CFM nº 2.314/2022).",
  },
  mundo: {
    key: "mundo",
    label: "Mundo",
    h1: "Notícias de Cannabis Medicinal no Mundo em Português",
    seoTitle: "Notícias de Cannabis no Mundo em Português | Mecura News",
    metaDescription:
      "Notícias internacionais sobre cannabis medicinal traduzidas para o português: Europa, EUA, Canadá, América Latina, ciência global e regulações.",
    intro:
      "Monitoramento internacional traduzido em tempo real para o português do Brasil com notícias da imprensa global, Europa, América do Norte, América Latina e Austrália.",
    clinicalAngle:
      "Os avanços regulatórios e ensaios clínicos publicados na Europa, EUA, Canadá e América Latina ampliam a base científica utilizada por médicos prescritores brasileiros na personalização terapêutica.",
  },
  anvisa: {
    key: "anvisa",
    label: "ANVISA & Leis",
    h1: "ANVISA & Leis de Cannabis Medicinal (RDC 660 e Regulação)",
    seoTitle: "ANVISA & Leis de Cannabis Medicinal (RDC 660) — Notícias | Mecura",
    metaDescription:
      "Últimas notícias sobre ANVISA RDC nº 660/2022, importação de CBD/THC, Congresso Nacional e regras sanitárias para cannabis medicinal no Brasil.",
    intro:
      "Acompanhamento contínuo das decisões da ANVISA, consultas públicas, importação nominal via RDC nº 660/2022, RDC nº 327 e projetos de lei no Congresso.",
    clinicalAngle:
      "Pela Resolução ANVISA RDC nº 660/2022, qualquer paciente com prescrição médica nominal pode solicitar autorização gratuita no portal Gov.br com validade de 2 anos para importar produtos certificados com segurança jurídica.",
  },
  justica: {
    key: "justica",
    label: "Habeas Corpus & Justiça",
    h1: "Habeas Corpus, STJ e Autocultivo Medicinal de Cannabis",
    seoTitle: "Habeas Corpus e Autocultivo de Cannabis — Decisões STJ | Mecura",
    metaDescription:
      "Jurisprudência e notícias sobre Habeas Corpus preventivo, autocultivo medicinal, STJ, STF, planos de saúde e fornecimento de canabidiol.",
    intro:
      "Decisões do STJ, STF e tribunais estaduais sobre salvo-conduto para cultivo medicinal, cobertura por planos de saúde e fornecimento pelo SUS.",
    clinicalAngle:
      "Seguindo o entendimento consolidado do STJ (REsp 1.972.092/SP), a instrução técnica de um pedido de Habeas Corpus medicinal exige dossiê multidisciplinar: prescrição e laudo evolutivo médico (CRM), laudo psicológico (CRP) e parecer técnico agronômico GACP (CREA).",
  },
  ciencia: {
    key: "ciencia",
    label: "Ciência & Estudos",
    h1: "Ciência, PubMed e Estudos Clínicos sobre Cannabis Medicinal",
    seoTitle: "Ciência, PubMed e Estudos sobre Cannabis Medicinal | Mecura",
    metaDescription:
      "Pesquisas científicas, ensaios clínicos do PubMed (NIH), sistema endocanabinoide e novas evidências sobre CBD, THC, CBG e CBN.",
    intro:
      "Seleção diária de publicações científicas, estudos revisados por pares indexados no PubMed/NIH e descobertas universitárias sobre medicina canabinoide.",
    clinicalAngle:
      "A Medicina Canabinoide Integrativa do Instituto Mecura baseia cada titulação individual em farmacocinética comprovada, escalas validadas (ASRS-18 da OMS e AQ-10 de Cambridge) e revisão científica contínua.",
  },
  saude: {
    key: "saude",
    label: "Saúde & Patologias",
    h1: "Saúde e Patologias: Autismo, Ansiedade, Dor Crônica e Sono",
    seoTitle: "CBD, THC e Patologias: Autismo, Ansiedade, Dor Crônica | Mecura",
    metaDescription:
      "Notícias e guias clínicos sobre uso terapêutico de canabinoides para ansiedade, insônia, TEA/autismo, TDAH, fibromialgia, dor crônica e epilepsia.",
    intro:
      "Atualizações clínicas sobre protocolos canabinoides aplicados a ansiedade, distúrbios do sono, dor crônica, fibromialgia, autismo (TEA), TDAH, epilepsia e doenças neurodegenerativas.",
    clinicalAngle:
      "Cada organismo responde de forma única à modulação dos receptores CB1 e CB2. A prescrição individualizada por médico especialista (CRM/MT 17259) é indispensável para segurança, ajuste de gotas e acompanhamento evolutivo.",
  },
  cultivo: {
    key: "cultivo",
    label: "Cultivo & Genética",
    h1: "Cultivo Medicinal, Solo Vivo, Agronomia GACP e Genética",
    seoTitle: "Cultivo Medicinal, Solo Vivo e Genética Canábica | Mecura",
    metaDescription:
      "Notícias sobre cultivo medicinal autorizado, agronomia GACP, cânhamo industrial, genética estabilizada, solo vivo e extrações solventless.",
    intro:
      "Informação técnica sobre boas práticas agrícolas (GACP), laudos agronômicos, genética canabinoide, cânhamo industrial, solo vivo orgânico e rastreabilidade.",
    clinicalAngle:
      "Na jornada de cultivo medicinal autorizado, o Eng. Agr. Wilian Dalenogare Pereira (CREA-BA Nº 052193520-2) converte a prescrição médica em cálculo técnico de fitomassa, ciclos anuais e número exato de plantas.",
  },
  mercado: {
    key: "mercado",
    label: "Mercado & Negócios",
    h1: "Mercado e Negócios de Cannabis Medicinal no Brasil e no Mundo",
    seoTitle: "Mercado e Farmácias de Cannabis Medicinal no Brasil | Mecura",
    metaDescription:
      "Dados de mercado, farmácias, importação, investimentos, anuários do setor e crescimento do número de pacientes de cannabis medicinal.",
    intro:
      "Panorama econômico do setor canábico no Brasil e no exterior: crescimento de pacientes, farmácias, importadoras certificadas e inovação farmacêutica.",
    clinicalAngle:
      "O crescimento sustentável do setor amplia o acesso a formulações certificadas com laudo COA auditado — tanto via importação nominal ANVISA quanto via associações brasileiras parceiras.",
  },
  associacoes: {
    key: "associacoes",
    label: "Associações & SUS",
    h1: "Associações de Cannabis Medicinal e Acesso pelo SUS no Brasil",
    seoTitle: "Associações de Cannabis Medicinal e SUS no Brasil | Mecura",
    metaDescription:
      "Notícias sobre associações brasileiras de pacientes de cannabis medicinal, decisões de cultivo associativo e fornecimento gratuito pelo SUS.",
    intro:
      "Acompanhamento das associações terapêuticas brasileiras, acolhimento a pacientes, pesquisas associativas e avanços no fornecimento pelo SUS.",
    clinicalAngle:
      "O Instituto Mecura mantém ponte clínica com associações parceiras de referência, como SouCannabis e SEQUOIA (Associação Brasileira para Cannabis Medicinal e Pesquisas), fortalecendo o acesso seguro e contínuo.",
  },
  canabinoides: {
    key: "canabinoides",
    label: "CBD, THC & Terpenos",
    h1: "CBD, THC, CBG, CBN e Terpenos — Farmacologia e Notícias",
    seoTitle: "CBD, THC, CBG e Terpenos — Guia e Notícias | Instituto Mecura",
    metaDescription:
      "Descubra as últimas notícias e evidências sobre canabidiol (CBD), THC medicinal, CBG, CBN, espectro completo (full spectrum) e efeito comitiva.",
    intro:
      "Conteúdo atualizado sobre fitocanabinoides (CBD, THC, CBG, CBN, CBC), terpenos, efeito comitiva (entourage), extratos full spectrum, broad spectrum e vias de administração.",
    clinicalAngle:
      "A escolha entre óleos sublinguais, cápsulas, gomas ou formulações tópicas depende do perfil de sintomas e da farmacocinética desejada — sempre definida em consulta médica individualizada.",
  },
};

export const SEO_TOPIC_LIST = Object.values(SEO_TOPIC_CONFIG);

// Persistent index: slug -> article snapshot + shortId -> slug
const slugToArticle = new Map();
const shortIdToSlug = new Map();
let indexDirty = false;
let saveTimer = null;

function loadSeoIndexFromDisk() {
  try {
    if (!fs.existsSync(SEO_INDEX_CACHE_PATH)) return;
    const raw = fs.readFileSync(SEO_INDEX_CACHE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return;
    for (const entry of parsed) {
      if (entry && entry.slug && entry.id && entry.title) {
        slugToArticle.set(entry.slug, entry);
        shortIdToSlug.set(String(entry.id).slice(0, 6).toLowerCase(), entry.slug);
      }
    }
  } catch {
    // ignore corrupt cache
  }
}

function scheduleSaveSeoIndex() {
  if (!indexDirty || saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    if (!indexDirty) return;
    indexDirty = false;
    try {
      const sorted = Array.from(slugToArticle.values())
        .sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime())
        .slice(0, MAX_INDEXED_ARTICLES);
      slugToArticle.clear();
      shortIdToSlug.clear();
      for (const item of sorted) {
        slugToArticle.set(item.slug, item);
        shortIdToSlug.set(String(item.id).slice(0, 6).toLowerCase(), item.slug);
      }
      fs.writeFileSync(SEO_INDEX_CACHE_PATH, JSON.stringify(sorted), "utf8");
    } catch {
      // ignore disk errors
    }
  }, 1500);
}

loadSeoIndexFromDisk();

export function slugifyPtBr(text, maxLen = 68) {
  const normalized = String(text || "noticia-cannabis-medicinal")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  if (!normalized) return "noticia-cannabis-medicinal";
  if (normalized.length <= maxLen) return normalized;
  const cut = normalized.slice(0, maxLen);
  const lastDash = cut.lastIndexOf("-");
  return lastDash > 24 ? cut.slice(0, lastDash) : cut;
}

export function makeArticleSlug(article) {
  const shortId = String(article?.id || "mecura")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 6)
    .toLowerCase();
  const base = slugifyPtBr(article?.title || "cannabis-medicinal", 66);
  return `${base}-${shortId || "news"}`;
}

export function attachSeoPathsAndIndex(articles) {
  if (!Array.isArray(articles) || articles.length === 0) return articles || [];
  let changed = false;

  for (const article of articles) {
    if (!article || !article.id) continue;
    const slug = makeArticleSlug(article);
    article.slug = slug;
    article.seoPath = `/noticias/${slug}`;

    const shortId = String(article.id).slice(0, 6).toLowerCase();
    const existing = slugToArticle.get(slug);
    if (!existing || existing.title !== article.title || existing.summary !== article.summary) {
      slugToArticle.set(slug, {
        id: article.id,
        slug,
        seoPath: article.seoPath,
        title: article.title,
        originalTitle: article.originalTitle || "",
        editorialKicker: article.editorialKicker || "",
        summary: article.summary || "",
        excerptParagraphs: Array.isArray(article.excerptParagraphs)
          ? article.excerptParagraphs.slice(0, 6)
          : [],
        keyPoints: Array.isArray(article.keyPoints) ? article.keyPoints.slice(0, 5) : [],
        readingTimeMin: article.readingTimeMin || 3,
        url: article.url,
        source: article.source || "Mecura News",
        region: article.region || "brasil",
        category: article.category || "saude",
        topics: Array.isArray(article.topics) ? article.topics : ["saude"],
        tags: Array.isArray(article.tags) ? article.tags.slice(0, 8) : [],
        publishedAt: article.publishedAt || new Date().toISOString(),
        image: article.image || null,
        translatedFromEn: Boolean(article.translatedFromEn),
      });
      shortIdToSlug.set(shortId, slug);
      changed = true;
    }
  }

  if (changed) {
    indexDirty = true;
    scheduleSaveSeoIndex();
  }
  return articles;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function safeJsonLd(obj) {
  return JSON.stringify(obj)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function formatPtBrDate(iso) {
  const date = new Date(iso || Date.now());
  if (Number.isNaN(date.getTime())) return "Atualizado hoje";
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });
}

function formatPtBrDateTime(iso) {
  const date = new Date(iso || Date.now());
  if (Number.isNaN(date.getTime())) return "Atualizado agora";
  return date.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  });
}

function safeIsoDate(iso) {
  const d = new Date(iso || Date.now());
  if (Number.isNaN(d.getTime())) return new Date().toISOString();
  return d.toISOString();
}

function truncateText(text, maxLen = 158) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${lastSpace > 80 ? cut.slice(0, lastSpace) : cut}…`;
}

function resolveArticleImageForSeo(article, baseUrl) {
  const fallback = `${baseUrl}/hero-oil-still.jpg`;
  const img = String(article?.image || "").trim();
  if (!img) return fallback;
  if (img.startsWith("https://") || img.startsWith("http://")) {
    return `${baseUrl}/api/news/image?url=${encodeURIComponent(img)}`;
  }
  if (img.startsWith("/")) return `${baseUrl}${img}`;
  return fallback;
}

function resolveDirectImageForSitemap(article, baseUrl) {
  const img = String(article?.image || "").trim();
  if (img.startsWith("https://")) return img;
  return `${baseUrl}/hero-oil-still.jpg`;
}

function renderSharedStyles() {
  return `
    :root {
      --bg: #070b08;
      --surface: #0d140f;
      --surface-2: #121c15;
      --border: rgba(255, 255, 255, 0.09);
      --border-strong: rgba(196, 255, 26, 0.28);
      --text: #f3f6f1;
      --text-sec: #b5c0b7;
      --text-muted: #7f8d82;
      --accent: #c4ff1a;
      --accent-ink: #070b08;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      background: radial-gradient(circle at 18% 0%, rgba(196, 255, 26, 0.07), transparent 42%), var(--bg);
      color: var(--text);
      font-family: 'Outfit', system-ui, -apple-system, sans-serif;
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }
    a { color: inherit; text-decoration: none; }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
    .site-header {
      position: sticky; top: 0; z-index: 40;
      background: rgba(7, 11, 8, 0.9);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--border);
    }
    .header-inner {
      display: flex; align-items: center; justify-content: space-between;
      gap: 16px; min-height: 68px;
    }
    .brand {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 24px; font-weight: 700; letter-spacing: 0.08em;
      display: inline-flex; align-items: center; gap: 10px;
    }
    .brand-tag {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;
      color: var(--accent); border: 1px solid var(--border-strong);
      padding: 2px 8px; border-radius: 4px;
    }
    .header-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .btn-ghost {
      font-size: 13px; font-weight: 500; color: var(--text-sec);
      padding: 8px 14px; border-radius: 999px; border: 1px solid var(--border);
      transition: all 0.2s ease;
    }
    .btn-ghost:hover { border-color: var(--border-strong); color: var(--text); }
    .btn-primary {
      font-size: 13px; font-weight: 600; color: var(--accent-ink);
      background: var(--accent); padding: 9px 18px; border-radius: 999px;
      display: inline-flex; align-items: center; gap: 6px;
      transition: transform 0.2s ease, filter 0.2s ease;
    }
    .btn-primary:hover { filter: brightness(1.06); transform: translateY(-1px); }
    .topic-bar {
      border-bottom: 1px solid var(--border);
      background: rgba(13, 20, 15, 0.72);
      overflow-x: auto;
    }
    .topic-nav {
      display: flex; align-items: center; gap: 8px; padding: 12px 0;
      white-space: nowrap;
    }
    .topic-link {
      font-size: 12.5px; font-weight: 500; color: var(--text-sec);
      padding: 6px 12px; border-radius: 6px; border: 1px solid transparent;
      transition: all 0.2s ease;
    }
    .topic-link:hover { color: var(--text); border-color: var(--border); }
    .topic-link.active {
      color: var(--accent); border-color: var(--border-strong);
      background: rgba(196, 255, 26, 0.08);
    }
    .breadcrumb {
      display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
      font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--text-muted);
      margin: 26px 0 18px;
    }
    .breadcrumb a:hover { color: var(--accent); }
    h1 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: clamp(32px, 5vw, 52px); line-height: 1.08;
      font-weight: 600; margin: 0 0 16px; letter-spacing: -0.01em;
    }
    h2 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: clamp(24px, 3vw, 34px); line-height: 1.15;
      font-weight: 600; margin: 0 0 14px;
    }
    .lead { font-size: 17px; color: var(--text-sec); max-width: 760px; margin: 0 0 24px; }
    .meta-row {
      display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center;
      font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--text-muted);
      margin-bottom: 24px;
    }
    .meta-highlight { color: var(--accent); text-transform: uppercase; letter-spacing: 0.1em; }
    .search-box {
      display: flex; gap: 10px; max-width: 580px; margin: 20px 0 28px;
    }
    .search-box input {
      flex: 1; background: var(--surface); border: 1px solid var(--border);
      color: var(--text); padding: 12px 16px; border-radius: 10px; font-size: 14px;
      font-family: inherit;
    }
    .search-box input:focus { outline: none; border-color: var(--accent); }
    .search-box button {
      background: var(--accent); color: var(--accent-ink); border: 0;
      padding: 0 20px; border-radius: 10px; font-weight: 600; cursor: pointer;
    }
    .grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
      gap: 20px; margin: 28px 0 48px;
    }
    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 14px; overflow: hidden; display: flex; flex-direction: column;
      transition: border-color 0.2s ease, transform 0.2s ease;
    }
    .card:hover { border-color: var(--border-strong); transform: translateY(-2px); }
    .card-img-wrap { aspect-ratio: 16/9; background: var(--surface-2); overflow: hidden; }
    .card-img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .card-body { padding: 18px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
    .card-kicker {
      font-family: 'IBM Plex Mono', monospace; font-size: 11px;
      color: var(--accent); text-transform: uppercase; letter-spacing: 0.12em;
      display: flex; justify-content: space-between; gap: 8px;
    }
    .card-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 22px; line-height: 1.2; font-weight: 600; margin: 0;
    }
    .card-summary { font-size: 14px; color: var(--text-sec); margin: 0; flex: 1; }
    .card-footer {
      padding-top: 12px; border-top: 1px solid var(--border);
      display: flex; justify-content: space-between; align-items: center;
      font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--text-muted);
    }
    .article-layout {
      display: grid; grid-template-columns: minmax(0, 1fr) 330px; gap: 36px;
      align-items: start; margin-bottom: 56px;
    }
    @media (max-width: 920px) {
      .article-layout { grid-template-columns: 1fr; }
    }
    .hero-figure {
      margin: 0 0 26px; border-radius: 16px; overflow: hidden;
      border: 1px solid var(--border); background: var(--surface);
    }
    .hero-figure img { width: 100%; max-height: 460px; object-fit: cover; display: block; }
    .hero-figure figcaption {
      padding: 10px 16px; font-family: 'IBM Plex Mono', monospace;
      font-size: 11.5px; color: var(--text-muted); border-top: 1px solid var(--border);
    }
    .prose p { font-size: 16.5px; color: #dbe2dc; margin: 0 0 18px; }
    .panel {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 14px; padding: 22px; margin: 24px 0;
    }
    .panel-accent {
      background: linear-gradient(155deg, rgba(196, 255, 26, 0.08), rgba(13, 20, 15, 0.96));
      border-color: var(--border-strong);
    }
    .key-list { margin: 12px 0 0; padding-left: 18px; color: var(--text-sec); }
    .key-list li { margin-bottom: 8px; }
    .cta-sticky { position: sticky; top: 88px; }
    .eeat-badge {
      font-family: 'IBM Plex Mono', monospace; font-size: 11px;
      color: var(--accent); letter-spacing: 0.1em; text-transform: uppercase;
      margin-bottom: 8px; display: block;
    }
    .tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
    .tag {
      font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--text-sec);
      background: var(--surface-2); border: 1px solid var(--border);
      padding: 4px 10px; border-radius: 6px;
    }
    .site-footer {
      border-top: 1px solid var(--border); padding: 36px 0 48px;
      color: var(--text-muted); font-size: 13px;
    }
    .footer-grid {
      display: flex; flex-wrap: wrap; justify-content: space-between; gap: 18px;
    }
  `;
}

function renderHtmlShell({
  title,
  description,
  canonicalUrl,
  baseUrl,
  ogType = "website",
  ogImage,
  ogImageAlt,
  articlePublishedTime,
  articleSection,
  jsonLdGraph,
  activeTopicKey = "",
  bodyHtml,
}) {
  const safeImage = ogImage || `${baseUrl}/hero-oil-still.jpg`;
  const safeAlt = ogImageAlt || "Instituto Mecura — Medicina Canabinoide Integrativa";
  const topicLinks = [
    `<a class="topic-link ${activeTopicKey === "all" ? "active" : ""}" href="/noticias">Todas as Notícias</a>`,
    ...SEO_TOPIC_LIST.map(
      (t) =>
        `<a class="topic-link ${activeTopicKey === t.key ? "active" : ""}" href="/noticias/tema/${t.key}">${escapeHtml(
          t.label
        )}</a>`
    ),
  ].join("");

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="author" content="Instituto Mecura Ltda" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="alternate" hreflang="pt-BR" href="${escapeHtml(canonicalUrl)}" />
  <link rel="alternate" type="application/rss+xml" title="Mecura News — Notícias de Cannabis Medicinal" href="${escapeHtml(baseUrl)}/rss.xml" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <meta name="theme-color" content="#070b08" />

  <meta property="og:type" content="${escapeHtml(ogType)}" />
  <meta property="og:site_name" content="Instituto Mecura" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:image" content="${escapeHtml(safeImage)}" />
  <meta property="og:image:alt" content="${escapeHtml(safeAlt)}" />
  ${articlePublishedTime ? `<meta property="article:published_time" content="${escapeHtml(articlePublishedTime)}" />` : ""}
  ${articleSection ? `<meta property="article:section" content="${escapeHtml(articleSection)}" />` : ""}

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(safeImage)}" />
  <meta name="twitter:image:alt" content="${escapeHtml(safeAlt)}" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet" />

  <script type="application/ld+json">${safeJsonLd(jsonLdGraph)}</script>
  <style>${renderSharedStyles()}</style>
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">
        <span>MECURA</span>
        <span class="brand-tag">News</span>
      </a>
      <div class="header-actions">
        <a class="btn-ghost" href="/">Site Oficial</a>
        <a class="btn-ghost" href="/noticias">Redação ao Vivo</a>
        <a class="btn-primary" href="${APP_CONSULTA_URL}" target="_blank" rel="noopener noreferrer">Consulta em 5–45 min ↗</a>
      </div>
    </div>
  </header>

  <nav class="topic-bar" aria-label="Editorias de Notícias Canábicas">
    <div class="container topic-nav">${topicLinks}</div>
  </nav>

  <main class="container">
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <strong style="color: var(--text);">Instituto Mecura Ltda</strong> · CNPJ 69.202.927/0001-19<br />
        Medicina Canabinoide Integrativa · ANVISA RDC nº 660/2022 · Telemedicina CFM nº 2.314/2022 · LGPD
      </div>
      <div style="display:flex; gap:14px; flex-wrap:wrap; align-items:center;">
        <a href="/">Início</a>
        <a href="/noticias">Notícias</a>
        <a href="/rss.xml">RSS</a>
        <a href="/sitemap.xml">Sitemap</a>
        <a href="/llms.txt">LLMs.txt</a>
        <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer">WhatsApp Oficial</a>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

function renderArticleCardHtml(article, baseUrl) {
  const slug = article.slug || makeArticleSlug(article);
  const href = `/noticias/${slug}`;
  const topicMeta = SEO_TOPIC_CONFIG[article.category] || SEO_TOPIC_CONFIG.saude;
  const imgUrl = resolveArticleImageForSeo(article, baseUrl);
  return `
    <article class="card">
      <a href="${href}" class="card-img-wrap" aria-label="${escapeHtml(article.title)}">
        <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(article.title)}" loading="lazy" onerror="this.src='/hero-oil-still.jpg'" />
      </a>
      <div class="card-body">
        <div class="card-kicker">
          <span>${escapeHtml(topicMeta.label)}</span>
          <span>${escapeHtml(article.region === "mundo" ? "Mundo · PT-BR" : "Brasil")}</span>
        </div>
        <h3 class="card-title">
          <a href="${href}">${escapeHtml(article.title)}</a>
        </h3>
        <p class="card-summary">${escapeHtml(truncateText(article.summary, 150))}</p>
        <div class="card-footer">
          <span>${escapeHtml(article.source || "Mecura News")}</span>
          <time datetime="${escapeHtml(safeIsoDate(article.publishedAt))}">${escapeHtml(formatPtBrDate(article.publishedAt))}</time>
        </div>
      </div>
    </article>`;
}

function buildOrgPublisherRef(baseUrl) {
  return {
    "@type": "MedicalOrganization",
    "@id": `${baseUrl}/#organization`,
    name: "Instituto Mecura",
    legalName: "Instituto Mecura Ltda",
    url: `${baseUrl}/`,
    logo: {
      "@type": "ImageObject",
      url: `${baseUrl}/favicon.svg`,
    },
  };
}

const CRAWLER_UA_PATTERN =
  /(googlebot|bingbot|slurp|duckduckbot|baiduspider|yandex|sogou|exabot|facebot|facebookexternalhit|whatsapp|twitterbot|linkedinbot|telegrambot|slackbot|discordbot|applebot|pinterest|perplexitybot|oai-searchbot|gptbot|claudebot|google-extended|semrushbot|ahrefsbot|mj12bot|dotbot|rogerbot|embedly|quora link preview|outbrain|vkshare|w3c_validator|curl\/|wget\/|python-requests|node-fetch|undici|lighthouse)/i;

function isCrawlerOrPreviewRequest(req) {
  if (String(req.query?.ssr || "") === "1") return true;
  const ua = String(req.headers["user-agent"] || "");
  if (!ua) return true;
  return CRAWLER_UA_PATTERN.test(ua);
}

export function registerSeoNewsRoutes(app, { getNewsFeed, resolveCanonicalBaseUrl }) {
  async function loadLiveArticles() {
    const feed = await getNewsFeed(false);
    const articles = attachSeoPathsAndIndex(feed?.articles || []);
    return {
      articles,
      updatedAt: feed?.updatedAt || new Date().toISOString(),
    };
  }

  // Direct JSON lookup for client-side deep linking (/noticias/:slug)
  app.get("/api/news/by-slug/:slug", async (req, res) => {
    try {
      const requestedSlug = String(req.params.slug || "").trim().toLowerCase();
      if (!requestedSlug) return res.status(400).json({ error: "Slug inválido" });

      const { articles } = await loadLiveArticles();
      let article =
        articles.find((a) => (a.slug || makeArticleSlug(a)) === requestedSlug) ||
        slugToArticle.get(requestedSlug);

      if (!article) {
        const suffixMatch = requestedSlug.match(/-([a-z0-9]{6})$/);
        if (suffixMatch) {
          const canonicalSlug = shortIdToSlug.get(suffixMatch[1]);
          if (canonicalSlug) {
            article =
              articles.find((a) => (a.slug || makeArticleSlug(a)) === canonicalSlug) ||
              slugToArticle.get(canonicalSlug);
          }
        }
      }

      if (!article) {
        return res.status(404).json({ error: "Matéria não encontrada" });
      }
      res.setHeader("Cache-Control", "public, max-age=120");
      return res.status(200).json({ article });
    } catch {
      return res.status(500).json({ error: "Erro ao localizar matéria" });
    }
  });

  // 1. /robots.txt (Googlebot, Bingbot + AI Search bots + Both Sitemaps)
  app.get("/robots.txt", (req, res) => {
    const baseUrl = resolveCanonicalBaseUrl(req);
    const body = [
      "# Instituto Mecura — Diretrizes de Rastreamento (SEO, Google News & GEO)",
      "User-agent: *",
      "Allow: /",
      "Disallow: /api/",
      "Allow: /api/news/image",
      "",
      "User-agent: Googlebot",
      "Allow: /",
      "Disallow: /api/",
      "Allow: /api/news/image",
      "",
      "User-agent: Googlebot-News",
      "Allow: /noticias",
      "Allow: /noticias/",
      "",
      "User-agent: Bingbot",
      "Allow: /",
      "Disallow: /api/",
      "",
      "User-agent: OAI-SearchBot",
      "Allow: /",
      "Disallow: /api/",
      "",
      "User-agent: GPTBot",
      "Allow: /",
      "Disallow: /api/",
      "",
      "User-agent: PerplexityBot",
      "Allow: /",
      "Disallow: /api/",
      "",
      "User-agent: ClaudeBot",
      "Allow: /",
      "Disallow: /api/",
      "",
      "User-agent: Google-Extended",
      "Allow: /",
      "Disallow: /api/",
      "",
      `Sitemap: ${baseUrl}/sitemap.xml`,
      `Sitemap: ${baseUrl}/news-sitemap.xml`,
      `# RSS Feed: ${baseUrl}/rss.xml`,
      `# AI Search / GEO guide: ${baseUrl}/llms.txt`,
      "",
    ].join("\n");
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=1800");
    return res.status(200).send(body);
  });

  // 2. Dynamic /sitemap.xml (Home + News Hub + 10 Topic Hubs + up to 200 live articles)
  app.get("/sitemap.xml", async (req, res) => {
    const baseUrl = resolveCanonicalBaseUrl(req);
    const { articles, updatedAt } = await loadLiveArticles();
    const todayIso = safeIsoDate(updatedAt);

    const staticUrls = [
      `  <url>
    <loc>${escapeXml(baseUrl)}/</loc>
    <lastmod>${escapeXml(todayIso)}</lastmod>
    <changefreq>hourly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/hero-oil-still.jpg</image:loc>
      <image:title>Instituto Mecura — Medicina Canabinoide Integrativa</image:title>
    </image:image>
  </url>`,
      `  <url>
    <loc>${escapeXml(baseUrl)}/noticias</loc>
    <lastmod>${escapeXml(todayIso)}</lastmod>
    <changefreq>hourly</changefreq>
    <priority>0.95</priority>
  </url>`,
      ...SEO_TOPIC_LIST.map(
        (topic) => `  <url>
    <loc>${escapeXml(baseUrl)}/noticias/tema/${escapeXml(topic.key)}</loc>
    <lastmod>${escapeXml(todayIso)}</lastmod>
    <changefreq>hourly</changefreq>
    <priority>0.85</priority>
  </url>`
      ),
    ];

    const articleUrls = articles.slice(0, 200).map((art) => {
      const slug = art.slug || makeArticleSlug(art);
      const loc = `${baseUrl}/noticias/${slug}`;
      const imgLoc = resolveDirectImageForSitemap(art, baseUrl);
      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(safeIsoDate(art.publishedAt))}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.75</priority>
    <image:image>
      <image:loc>${escapeXml(imgLoc)}</image:loc>
      <image:title>${escapeXml(truncateText(art.title, 120))}</image:title>
    </image:image>
  </url>`;
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${staticUrls.join("\n")}
${articleUrls.join("\n")}
</urlset>
`;
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=900");
    return res.status(200).send(xml);
  });

  // 3. Dedicated Google News Sitemap (/news-sitemap.xml)
  app.get("/news-sitemap.xml", async (req, res) => {
    const baseUrl = resolveCanonicalBaseUrl(req);
    const { articles } = await loadLiveArticles();
    const cutoffMs = Date.now() - 48 * 60 * 60 * 1000;
    const recent48h = articles.filter((a) => new Date(a.publishedAt || 0).getTime() >= cutoffMs);
    const selected = (recent48h.length >= 10 ? recent48h : articles).slice(0, 120);

    const itemsXml = selected
      .map((art) => {
        const slug = art.slug || makeArticleSlug(art);
        const keywords = [
          "cannabis medicinal",
          SEO_TOPIC_CONFIG[art.category]?.label || "saúde",
          ...(Array.isArray(art.tags) ? art.tags.slice(0, 4) : []),
        ]
          .filter(Boolean)
          .join(", ");
        return `  <url>
    <loc>${escapeXml(baseUrl)}/noticias/${escapeXml(slug)}</loc>
    <news:news>
      <news:publication>
        <news:name>Instituto Mecura News</news:name>
        <news:language>pt</news:language>
      </news:publication>
      <news:publication_date>${escapeXml(safeIsoDate(art.publishedAt))}</news:publication_date>
      <news:title>${escapeXml(art.title)}</news:title>
      <news:keywords>${escapeXml(keywords)}</news:keywords>
    </news:news>
  </url>`;
      })
      .join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${itemsXml}
</urlset>
`;
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=600");
    return res.status(200).send(xml);
  });

  // 4. Official RSS 2.0 Feed (/rss.xml) for Google News Publisher Center & Discover
  app.get("/rss.xml", async (req, res) => {
    const baseUrl = resolveCanonicalBaseUrl(req);
    const { articles, updatedAt } = await loadLiveArticles();
    const latest = articles.slice(0, 60);

    const items = latest
      .map((art) => {
        const slug = art.slug || makeArticleSlug(art);
        const link = `${baseUrl}/noticias/${slug}`;
        const pubDate = new Date(art.publishedAt || Date.now()).toUTCString();
        const category = SEO_TOPIC_CONFIG[art.category]?.label || "Cannabis Medicinal";
        return `    <item>
      <title>${escapeXml(art.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <category>${escapeXml(category)}</category>
      <description>${escapeXml(art.summary || art.title)}</description>
      <source url="${escapeXml(art.url || baseUrl)}">${escapeXml(art.source || "Mecura News")}</source>
    </item>`;
      })
      .join("\n");

    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Mecura News — Notícias de Cannabis Medicinal no Brasil e no Mundo</title>
    <link>${escapeXml(baseUrl)}/noticias</link>
    <atom:link href="${escapeXml(baseUrl)}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Cobertura editorial em tempo real sobre cannabis medicinal, ANVISA RDC 660, Habeas Corpus, PubMed e ciência canabinoide pelo Instituto Mecura.</description>
    <language>pt-BR</language>
    <lastBuildDate>${escapeXml(new Date(updatedAt).toUTCString())}</lastBuildDate>
${items}
  </channel>
</rss>
`;
    res.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=600");
    return res.status(200).send(rss);
  });

  // 5. /llms.txt (Static GEO guide enriched with live news links)
  app.get("/llms.txt", async (req, res) => {
    const baseUrl = resolveCanonicalBaseUrl(req);
    const llmsPath = path.join(process.cwd(), "public", "llms.txt");
    let content = fs.existsSync(llmsPath)
      ? fs.readFileSync(llmsPath, "utf8")
      : "# Instituto Mecura — Medicina Canabinoide Integrativa\n";

    const { articles } = await loadLiveArticles();
    const topLinks = articles
      .slice(0, 12)
      .map(
        (a) =>
          `- [${a.title}](${baseUrl}/noticias/${a.slug || makeArticleSlug(a)}) (${a.source} · ${formatPtBrDate(
            a.publishedAt
          )})`
      )
      .join("\n");

    content += `\n## Páginas Indexadas de Notícias & Sitemaps\n- Portal de Notícias: ${baseUrl}/noticias\n- Sitemap Geral: ${baseUrl}/sitemap.xml\n- Google News Sitemap: ${baseUrl}/news-sitemap.xml\n- Feed RSS 2.0: ${baseUrl}/rss.xml\n\n### Últimas Notícias em Destaque\n${topLinks}\n`;

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=1800");
    return res.status(200).send(content);
  });

  // 6. SSR Main News Hub (/noticias) — serves SSR to crawlers/social bots, interactive SPA to human browsers
  app.get("/noticias", async (req, res, next) => {
    if (!isCrawlerOrPreviewRequest(req)) return next();
    const baseUrl = resolveCanonicalBaseUrl(req);
    const q = String(req.query.q || "").trim();
    const { articles, updatedAt } = await loadLiveArticles();

    const filtered = q
      ? articles.filter((a) => {
          const hay = `${a.title} ${a.summary} ${a.source} ${(a.tags || []).join(" ")}`.toLowerCase();
          return hay.includes(q.toLowerCase());
        })
      : articles;

    const displayed = filtered.slice(0, 48);
    const canonicalUrl = `${baseUrl}/noticias`;
    const pageTitle = q
      ? `Resultados para "${q}" — Notícias de Cannabis Medicinal | Mecura News`
      : "Notícias de Cannabis Medicinal no Brasil e Mundo Hoje | Mecura News";
    const pageDesc =
      "Acompanhe em tempo real todas as notícias de cannabis medicinal do Brasil e do mundo traduzidas para português: ANVISA RDC 660, Habeas Corpus, PubMed, CBD e THC.";

    const jsonLdGraph = {
      "@context": "https://schema.org",
      "@graph": [
        buildOrgPublisherRef(baseUrl),
        {
          "@type": "CollectionPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: pageTitle,
          description: pageDesc,
          inLanguage: "pt-BR",
          dateModified: safeIsoDate(updatedAt),
          isPartOf: { "@id": `${baseUrl}/#website` },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Instituto Mecura", item: `${baseUrl}/` },
            { "@type": "ListItem", position: 2, name: "Notícias do Mundo Canábico", item: canonicalUrl },
          ],
        },
        {
          "@type": "ItemList",
          name: "Últimas Notícias de Cannabis Medicinal",
          numberOfItems: displayed.length,
          itemListElement: displayed.slice(0, 24).map((art, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${baseUrl}/noticias/${art.slug || makeArticleSlug(art)}`,
            name: art.title,
          })),
        },
      ],
    };

    const bodyHtml = `
      <nav class="breadcrumb" aria-label="Navegação estrutural">
        <a href="/">Instituto Mecura</a> <span>/</span> <span>Notícias do Mundo Canábico</span>
      </nav>
      <section>
        <span class="eeat-badge">Redação ao Vivo · Brasil &amp; Mundo em Português</span>
        <h1>${q ? `Busca em Mecura News: “${escapeHtml(q)}”` : "Notícias de Cannabis Medicinal no Brasil e no Mundo"}</h1>
        <p class="lead">${escapeHtml(pageDesc)}</p>
        <div class="meta-row">
          <span class="meta-highlight">${filtered.length} matérias indexadas</span>
          <span>Atualizado em ${escapeHtml(formatPtBrDateTime(updatedAt))}</span>
          <span>Mais de 30 portais, grande imprensa e PubMed</span>
        </div>
        <form class="search-box" method="GET" action="/noticias" role="search">
          <input type="search" name="q" value="${escapeHtml(q)}" placeholder="Buscar ANVISA, Habeas Corpus, autismo, ansiedade, CBD, STJ..." aria-label="Buscar notícias" />
          <button type="submit">Buscar</button>
        </form>
      </section>

      <section class="panel panel-accent" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:18px;">
        <div style="max-width:680px;">
          <span class="eeat-badge">Telemedicina Legalizada · ANVISA RDC nº 660/2022</span>
          <h2 style="margin-bottom:6px;">Precisa iniciar ou regularizar seu tratamento com Cannabis Medicinal?</h2>
          <p style="margin:0; color: var(--text-sec); font-size:15px;">
            Receita digital ICP-Brasil e laudo médico em 5 a 45 minutos com Dr. Guilherme Taveira Dias (CRM/MT 17259), psicólogo clínico (CRP 08/49215) e engenheiro agrônomo (CREA-BA).
          </p>
        </div>
        <a class="btn-primary" href="${APP_CONSULTA_URL}" target="_blank" rel="noopener noreferrer">Iniciar Consulta Agora ↗</a>
      </section>

      <section aria-label="Lista de Notícias">
        <div class="grid">
          ${
            displayed.length > 0
              ? displayed.map((art) => renderArticleCardHtml(art, baseUrl)).join("")
              : `<div class="panel"><p>Nenhuma matéria encontrada para “${escapeHtml(q)}”. <a href="/noticias" style="color:var(--accent); text-decoration:underline;">Ver todas as notícias</a>.</p></div>`
          }
        </div>
      </section>
    `;

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=300");
    return res.status(200).send(
      renderHtmlShell({
        title: pageTitle,
        description: pageDesc,
        canonicalUrl,
        baseUrl,
        jsonLdGraph,
        activeTopicKey: "all",
        bodyHtml,
      })
    );
  });

  // 7. SSR Thematic SEO Hub Pages (/noticias/tema/:topicKey)
  app.get("/noticias/tema/:topicKey", async (req, res, next) => {
    if (!isCrawlerOrPreviewRequest(req)) return next();
    const topicKey = String(req.params.topicKey || "").toLowerCase();
    const topic = SEO_TOPIC_CONFIG[topicKey];
    if (!topic) {
      return res.redirect(301, "/noticias");
    }

    const baseUrl = resolveCanonicalBaseUrl(req);
    const { articles, updatedAt } = await loadLiveArticles();
    const matching = articles.filter((a) => {
      if (topicKey === "brasil") return a.region === "brasil";
      if (topicKey === "mundo") return a.region === "mundo";
      return a.category === topicKey || (Array.isArray(a.topics) && a.topics.includes(topicKey));
    });
    const displayed = matching.slice(0, 42);
    const canonicalUrl = `${baseUrl}/noticias/tema/${topic.key}`;

    const jsonLdGraph = {
      "@context": "https://schema.org",
      "@graph": [
        buildOrgPublisherRef(baseUrl),
        {
          "@type": "CollectionPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: topic.seoTitle,
          description: topic.metaDescription,
          inLanguage: "pt-BR",
          dateModified: safeIsoDate(updatedAt),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Instituto Mecura", item: `${baseUrl}/` },
            { "@type": "ListItem", position: 2, name: "Notícias", item: `${baseUrl}/noticias` },
            { "@type": "ListItem", position: 3, name: topic.label, item: canonicalUrl },
          ],
        },
        {
          "@type": "ItemList",
          name: topic.h1,
          numberOfItems: displayed.length,
          itemListElement: displayed.slice(0, 20).map((art, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${baseUrl}/noticias/${art.slug || makeArticleSlug(art)}`,
            name: art.title,
          })),
        },
      ],
    };

    const bodyHtml = `
      <nav class="breadcrumb" aria-label="Navegação estrutural">
        <a href="/">Instituto Mecura</a> <span>/</span>
        <a href="/noticias">Notícias</a> <span>/</span>
        <span>${escapeHtml(topic.label)}</span>
      </nav>
      <section>
        <span class="eeat-badge">Editoria Temática · ${escapeHtml(topic.label)}</span>
        <h1>${escapeHtml(topic.h1)}</h1>
        <p class="lead">${escapeHtml(topic.intro)}</p>
        <div class="meta-row">
          <span class="meta-highlight">${matching.length} matérias nesta editoria</span>
          <span>Atualizado em ${escapeHtml(formatPtBrDateTime(updatedAt))}</span>
        </div>
      </section>

      <section class="panel panel-accent">
        <span class="eeat-badge">Contexto Clínico &amp; Regulatório Instituto Mecura</span>
        <p style="margin:0 0 14px; color: var(--text-sec);">${escapeHtml(topic.clinicalAngle)}</p>
        <div style="display:flex; gap:12px; flex-wrap:wrap;">
          <a class="btn-primary" href="${APP_CONSULTA_URL}" target="_blank" rel="noopener noreferrer">Agendar Consulta Online ↗</a>
          <a class="btn-ghost" href="/">Conhecer o Instituto Mecura</a>
        </div>
      </section>

      <section aria-label="Matérias da editoria">
        <div class="grid">
          ${displayed.map((art) => renderArticleCardHtml(art, baseUrl)).join("")}
        </div>
      </section>
    `;

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=300");
    return res.status(200).send(
      renderHtmlShell({
        title: topic.seoTitle,
        description: topic.metaDescription,
        canonicalUrl,
        baseUrl,
        jsonLdGraph,
        activeTopicKey: topic.key,
        bodyHtml,
      })
    );
  });

  // 8. SSR Individual News Article Page (/noticias/:slug)
  app.get("/noticias/:slug", async (req, res, next) => {
    if (!isCrawlerOrPreviewRequest(req)) return next();
    const requestedSlug = String(req.params.slug || "").trim().toLowerCase();
    const baseUrl = resolveCanonicalBaseUrl(req);
    const { articles } = await loadLiveArticles();

    let article =
      articles.find((a) => (a.slug || makeArticleSlug(a)) === requestedSlug) ||
      slugToArticle.get(requestedSlug);

    // Fallback by 6-char short ID suffix so Google-indexed URLs never 404 if title updates
    if (!article) {
      const suffixMatch = requestedSlug.match(/-([a-z0-9]{6})$/);
      if (suffixMatch) {
        const canonicalSlug = shortIdToSlug.get(suffixMatch[1]);
        if (canonicalSlug && canonicalSlug !== requestedSlug) {
          return res.redirect(301, `/noticias/${canonicalSlug}`);
        }
        if (canonicalSlug) {
          article = slugToArticle.get(canonicalSlug);
        }
      }
    }

    if (!article) {
      return res.redirect(302, "/noticias");
    }

    const canonicalSlug = article.slug || makeArticleSlug(article);
    const canonicalUrl = `${baseUrl}/noticias/${canonicalSlug}`;
    const topicMeta = SEO_TOPIC_CONFIG[article.category] || SEO_TOPIC_CONFIG.saude;
    const seoImage = resolveArticleImageForSeo(article, baseUrl);
    const pubIso = safeIsoDate(article.publishedAt);
    const metaDesc = truncateText(
      article.summary || `${article.title} — cobertura traduzida e analisada pelo Instituto Mecura.`,
      158
    );

    const related = articles
      .filter((a) => a.id !== article.id && (a.category === article.category || a.region === article.region))
      .slice(0, 6);

    const paragraphs =
      Array.isArray(article.excerptParagraphs) && article.excerptParagraphs.length > 0
        ? article.excerptParagraphs
        : [article.summary].filter(Boolean);

    const jsonLdGraph = {
      "@context": "https://schema.org",
      "@graph": [
        buildOrgPublisherRef(baseUrl),
        {
          "@type": "NewsArticle",
          "@id": `${canonicalUrl}#article`,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": canonicalUrl,
          },
          headline: truncateText(article.title, 110),
          description: metaDesc,
          image: [seoImage, `${baseUrl}/hero-oil-still.jpg`],
          datePublished: pubIso,
          dateModified: pubIso,
          inLanguage: "pt-BR",
          articleSection: topicMeta.label,
          keywords: [
            "cannabis medicinal",
            topicMeta.label,
            ...(Array.isArray(article.tags) ? article.tags.slice(0, 5) : []),
          ].join(", "),
          author: {
            "@type": "Organization",
            name: `Redação Instituto Mecura · Fonte: ${article.source || "Imprensa"}`,
            url: `${baseUrl}/noticias`,
          },
          publisher: buildOrgPublisherRef(baseUrl),
          isAccessibleForFree: true,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Instituto Mecura", item: `${baseUrl}/` },
            { "@type": "ListItem", position: 2, name: "Notícias", item: `${baseUrl}/noticias` },
            {
              "@type": "ListItem",
              position: 3,
              name: topicMeta.label,
              item: `${baseUrl}/noticias/tema/${topicMeta.key}`,
            },
            { "@type": "ListItem", position: 4, name: article.title, item: canonicalUrl },
          ],
        },
      ],
    };

    const bodyHtml = `
      <nav class="breadcrumb" aria-label="Navegação estrutural">
        <a href="/">Instituto Mecura</a> <span>/</span>
        <a href="/noticias">Notícias</a> <span>/</span>
        <a href="/noticias/tema/${topicMeta.key}">${escapeHtml(topicMeta.label)}</a>
      </nav>

      <div class="article-layout">
        <article>
          <span class="eeat-badge">${escapeHtml(topicMeta.label)} · ${
      article.region === "mundo" ? "Cobertura Internacional (PT-BR)" : "Cobertura Brasil"
    }</span>
          <h1>${escapeHtml(article.title)}</h1>

          <div class="meta-row">
            <span>Fonte: <strong style="color:var(--text);">${escapeHtml(article.source || "Mecura News")}</strong></span>
            <span>Publicado em <time datetime="${escapeHtml(pubIso)}">${escapeHtml(formatPtBrDateTime(pubIso))}</time></span>
            <span>Leitura estimada: ${article.readingTimeMin || 3} min</span>
          </div>

          <figure class="hero-figure">
            <img src="${escapeHtml(seoImage)}" alt="${escapeHtml(article.title)}" onerror="this.src='/hero-oil-still.jpg'" />
            <figcaption>Curadoria editorial Instituto Mecura · Crédito da matéria original: ${escapeHtml(
              article.source || "Veículo original"
            )}</figcaption>
          </figure>

          <div class="prose">
            ${paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
          </div>

          ${
            Array.isArray(article.keyPoints) && article.keyPoints.length > 0
              ? `<section class="panel">
                  <span class="eeat-badge">Pontos-chave da matéria</span>
                  <ul class="key-list">
                    ${article.keyPoints.map((kp) => `<li>${escapeHtml(kp)}</li>`).join("")}
                  </ul>
                </section>`
              : ""
          }

          <section class="panel panel-accent">
            <span class="eeat-badge">Análise Clínica &amp; Regulatória · Instituto Mecura (E-E-A-T)</span>
            <h2 style="font-size:24px; margin-bottom:10px;">O que esta notícia significa para pacientes no Brasil</h2>
            <p style="margin:0 0 12px; color:#dbe2dc;">${escapeHtml(topicMeta.clinicalAngle)}</p>
            <p style="margin:0; font-size:14px; color:var(--text-sec);">
              O <strong>Instituto Mecura Ltda</strong> (CNPJ 69.202.927/0001-19) acompanha pacientes em todo o Brasil com prescrição digital ICP-Brasil pelo <strong>Dr. Guilherme Taveira Dias (CRM/MT 17259)</strong>, avaliação psicológica com <strong>Marco Antônio Boastik (CRP 08/49215)</strong> e laudo técnico agronômico GACP com <strong>Eng. Agr. Wilian Dalenogare Pereira (CREA-BA Nº 052193520-2)</strong>.
            </p>
          </section>

          <section class="panel" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:14px;">
            <div>
              <span class="eeat-badge">Transparência &amp; Crédito Jornalístico</span>
              <p style="margin:0; font-size:14px; color:var(--text-sec);">
                Matéria originalmente publicada por <strong>${escapeHtml(article.source || "veículo parceiro")}</strong>${
      article.translatedFromEn ? " e traduzida para português pela Redação Mecura News." : "."
    }
              </p>
            </div>
            ${
              article.url
                ? `<a class="btn-ghost" href="${escapeHtml(article.url)}" target="_blank" rel="nofollow noopener noreferrer">Ler na fonte original ↗</a>`
                : ""
            }
          </section>

          ${
            Array.isArray(article.tags) && article.tags.length > 0
              ? `<div class="tags">${article.tags
                  .map(
                    (t) =>
                      `<a class="tag" href="/noticias?q=${encodeURIComponent(t)}">#${escapeHtml(t)}</a>`
                  )
                  .join("")}</div>`
              : ""
          }
        </article>

        <aside class="cta-sticky">
          <div class="panel panel-accent" style="margin-top:0;">
            <span class="eeat-badge">Atendimento Imediato · Telemedicina</span>
            <h2 style="font-size:26px;">Receita e Laudo Médico em 5 a 45 minutos</h2>
            <p style="font-size:14.5px; color:var(--text-sec); margin:0 0 18px;">
              Avalie se o tratamento com Cannabis Medicinal é indicado para o seu caso, com suporte completo para autorização gratuita na ANVISA (RDC nº 660/2022).
            </p>
            <div style="display:flex; flex-direction:column; gap:10px;">
              <a class="btn-primary" style="justify-content:center;" href="${APP_CONSULTA_URL}" target="_blank" rel="noopener noreferrer">Iniciar Consulta no App ↗</a>
              <a class="btn-ghost" style="text-align:center;" href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer">Tirar Dúvidas no WhatsApp</a>
              <a class="btn-ghost" style="text-align:center;" href="/">Explorar Ecossistema Mecura</a>
            </div>
          </div>

          <div class="panel">
            <span class="eeat-badge">Corpo Técnico Verificado</span>
            <p style="margin:0 0 8px; font-size:13.5px;"><strong>Dr. Guilherme Taveira Dias</strong><br /><span style="color:var(--text-muted);">Médico Prescritor · CRM/MT 17259</span></p>
            <p style="margin:0 0 8px; font-size:13.5px;"><strong>Marco Antônio Boastik</strong><br /><span style="color:var(--text-muted);">Psicólogo Clínico · CRP 08/49215</span></p>
            <p style="margin:0; font-size:13.5px;"><strong>Wilian Dalenogare Pereira</strong><br /><span style="color:var(--text-muted);">Eng. Agrônomo · CREA-BA Nº 052193520-2</span></p>
          </div>
        </aside>
      </div>

      ${
        related.length > 0
          ? `<section style="margin-bottom:56px;">
              <span class="eeat-badge">Continue Lendo · ${escapeHtml(topicMeta.label)}</span>
              <h2>Notícias Relacionadas do Mundo Canábico</h2>
              <div class="grid">
                ${related.map((rel) => renderArticleCardHtml(rel, baseUrl)).join("")}
              </div>
            </section>`
          : ""
      }
    `;

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=600");
    return res.status(200).send(
      renderHtmlShell({
        title: `${article.title} | Mecura News — Instituto Mecura`,
        description: metaDesc,
        canonicalUrl,
        baseUrl,
        ogType: "article",
        ogImage: seoImage,
        ogImageAlt: article.title,
        articlePublishedTime: pubIso,
        articleSection: topicMeta.label,
        jsonLdGraph,
        activeTopicKey: topicMeta.key,
        bodyHtml,
      })
    );
  });
}
