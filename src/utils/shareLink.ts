import type { NewsArticle, NewsDatePeriod, NewsTopicKey } from "../data/newsTopics";

const VALID_TOPICS = new Set<NewsTopicKey>([
  "inicio",
  "ultimas",
  "brasil",
  "mundo",
  "anvisa",
  "justica",
  "ciencia",
  "saude",
  "cultivo",
  "mercado",
  "associacoes",
  "canabinoides",
]);

const VALID_PERIODS = new Set<NewsDatePeriod>([
  "todos",
  "hoje",
  "48h",
  "7d",
  "30d",
  "90d",
]);

const VALID_CURADORIA = new Set<string>([
  "fertilizantes",
  "extracoes",
  "sementes",
  "vaporizacao",
  "mentorias",
  "pedro-nicoletti",
]);

export function slugifyPtBrClient(text: string, maxLen = 66): string {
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

export function getArticleSeoPath(article: Pick<NewsArticle, "id" | "title" | "slug" | "seoPath">): string {
  if (article.seoPath && article.seoPath.startsWith("/noticias/")) {
    return article.seoPath;
  }
  if (article.slug) {
    return `/noticias/${article.slug}`;
  }
  const shortId = String(article.id || "news")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 6)
    .toLowerCase();
  return `/noticias/${slugifyPtBrClient(article.title)}-${shortId || "news"}`;
}

export function buildNewsUrlPath({
  topic = "inicio",
  period = "todos",
  query = "",
}: {
  topic?: NewsTopicKey;
  period?: NewsDatePeriod;
  query?: string;
}): string {
  const basePath =
    topic && topic !== "inicio" && topic !== "ultimas" && VALID_TOPICS.has(topic)
      ? `/noticias/tema/${topic}`
      : "/noticias";

  const params = new URLSearchParams();
  if (period && period !== "todos" && VALID_PERIODS.has(period)) {
    params.set("periodo", period);
  }
  const trimmedQ = query.trim();
  if (trimmedQ.length >= 2) {
    params.set("q", trimmedQ);
  }
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export interface ParsedAppRoute {
  mode: "portal" | "site" | "noticias";
  topic: NewsTopicKey;
  period: NewsDatePeriod;
  query: string;
  articleSlug: string | null;
  curadoriaId: string | null;
  sectionHash: string | null;
}

export function parseAppRoute(
  pathnameInput?: string,
  searchInput?: string,
  hashInput?: string
): ParsedAppRoute {
  const pathname = (
    pathnameInput ?? (typeof window !== "undefined" ? window.location.pathname : "/")
  )
    .replace(/\/+$/, "") || "/";
  const search =
    searchInput ?? (typeof window !== "undefined" ? window.location.search : "");
  const rawHash =
    hashInput ?? (typeof window !== "undefined" ? window.location.hash : "");
  const sectionHash = rawHash.replace(/^#/, "").trim() || null;

  const params = new URLSearchParams(search);
  const rawPeriod = (params.get("periodo") || "todos").toLowerCase() as NewsDatePeriod;
  const period: NewsDatePeriod = VALID_PERIODS.has(rawPeriod) ? rawPeriod : "todos";
  const query = (params.get("q") || "").trim();
  const areaParam = (params.get("area") || "").toLowerCase();

  // /noticias/tema/:topic
  const topicMatch = pathname.match(/^\/noticias\/tema\/([a-z0-9-]+)$/i);
  if (topicMatch) {
    const candidate = topicMatch[1].toLowerCase() as NewsTopicKey;
    return {
      mode: "noticias",
      topic: VALID_TOPICS.has(candidate) ? candidate : "inicio",
      period,
      query,
      articleSlug: null,
      curadoriaId: null,
      sectionHash: null,
    };
  }

  // /noticias/hoje shortcut
  if (pathname === "/noticias/hoje") {
    return {
      mode: "noticias",
      topic: "ultimas",
      period: "hoje",
      query,
      articleSlug: null,
      curadoriaId: null,
      sectionHash: null,
    };
  }

  // /noticias/:slug
  const slugMatch = pathname.match(/^\/noticias\/([a-z0-9-]+)$/i);
  if (slugMatch) {
    return {
      mode: "noticias",
      topic: "inicio",
      period,
      query,
      articleSlug: slugMatch[1].toLowerCase(),
      curadoriaId: null,
      sectionHash: null,
    };
  }

  // /noticias or ?area=noticias
  if (pathname === "/noticias" || areaParam === "noticias") {
    return {
      mode: "noticias",
      topic: "inicio",
      period,
      query,
      articleSlug: null,
      curadoriaId: null,
      sectionHash: null,
    };
  }

  // /curadoria/:id
  const curadoriaMatch = pathname.match(/^\/curadoria\/([a-z0-9-]+)$/i);
  if (curadoriaMatch && VALID_CURADORIA.has(curadoriaMatch[1].toLowerCase())) {
    return {
      mode: "portal",
      topic: "inicio",
      period: "todos",
      query: "",
      articleSlug: null,
      curadoriaId: curadoriaMatch[1].toLowerCase(),
      sectionHash: null,
    };
  }

  // /site or any #section anchor skips the entry portal directly to the site
  if (pathname === "/site" || areaParam === "site" || Boolean(sectionHash)) {
    return {
      mode: "site",
      topic: "inicio",
      period: "todos",
      query: "",
      articleSlug: null,
      curadoriaId: null,
      sectionHash,
    };
  }

  return {
    mode: "portal",
    topic: "inicio",
    period: "todos",
    query: "",
    articleSlug: null,
    curadoriaId: null,
    sectionHash: null,
  };
}

export async function copyOrShareUrl({
  pathOrUrl,
  title,
  text,
}: {
  pathOrUrl: string;
  title: string;
  text?: string;
}): Promise<"shared" | "copied" | "failed"> {
  if (typeof window === "undefined") return "failed";
  const fullUrl = pathOrUrl.startsWith("http")
    ? pathOrUrl
    : `${window.location.origin}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;

  // Prefer clipboard on desktop for predictable 1-click copy, native share on mobile touch devices
  const isTouchMobile =
    typeof navigator !== "undefined" &&
    "share" in navigator &&
    window.matchMedia("(pointer: coarse)").matches;

  if (isTouchMobile) {
    try {
      await navigator.share({ title, text: text || title, url: fullUrl });
      return "shared";
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return "failed";
    }
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(fullUrl);
      return "copied";
    }
  } catch {
    // fallback below
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = fullUrl;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok ? "copied" : "failed";
  } catch {
    return "failed";
  }
}
