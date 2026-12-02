import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Instagram,
  MessageCircle,
  Share2,
  X,
} from "lucide-react";
import { BRAND } from "../data/mecuraContent";
import { copyOrShareUrl } from "../utils/shareLink";
import botanicalCanopyImg from "../assets/images/botanical_glass_canopy_1795193967807.jpg";

function publicMediaUrl(filename: string): string {
  return `${import.meta.env.BASE_URL}${encodeURIComponent(filename)}`;
}

const BROCOLIS_CLUB_URL = "https://www.brocolisclub.com.br/";
const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const PORTAL_MEDIA = {
  officialSiteVideo: publicMediaUrl("Logo_outro_animation_sequence_1080p_20260923174030.mp4"),
  officialSitePoster: "/hero-oil-still.jpg",
  consultationStudio: publicMediaUrl("FLOWERMED_bottles_and_gummies_pr…_a63e969c_2K.jpg"),
  newsCollage: publicMediaUrl("Vaporizações.jpg"),
  fertilizers: "/assets/aistudio/image_c1f369c5.png",
  extractionVideo: publicMediaUrl("extrações.mp4"),
  extractionRig: publicMediaUrl("Equipamento  extraços.jpg"),
  extractionLogo: publicMediaUrl("Equipamento de extração.jpg"),
  seedsHighbreed: publicMediaUrl("Whisk_0dc4c71167beee0ba7b4840785bc172bdr.png"),
  vaporizers: publicMediaUrl("Vaporização.jpg"),
  mentorias: publicMediaUrl("Mentorias.jpg"),
  brocolisClub: "/assets/aistudio/image_81c06caa.png",
  pedroNicoletti: "/assets/aistudio/instagram_mecura.app_Ddw-uDPmuYH_d4fc9ee3.jpg",
} as const;

interface CuratedProductItem {
  index: string;
  category: string;
  name: string;
  paragraphs: string[];
}

interface CuratedVerticalDetail {
  id: string;
  index: string;
  partner: string;
  title: string;
  subtitle: string;
  description: string;
  products?: CuratedProductItem[];
  highlights: string[];
  heroImage: string;
  heroPosition?: string;
  portraitHero?: boolean;
  partnerBadgeImage?: string;
  partnerBadgeLabel?: string;
  instagramUrl?: string;
  instagramHandle?: string;
  whatsappMessage: string;
  whatsappCta: string;
  siteSectionId: string;
  siteSectionLabel: string;
}

const CURATED_VERTICALS: Record<string, CuratedVerticalDetail> = {
  fertilizantes: {
    id: "fertilizantes",
    index: "04",
    partner: "BKM Ferts · JLF & EM5",
    title: "Os Melhores Fertilizantes do Mundo",
    subtitle:
      "Dupla orgânica BKM Ferts para solo vivo e manejo biológico: Biofertilizante Líquido JLF e EM5 BKM Ferts.",
    description:
      "Curadoria de nutrição botânica e proteção natural em cultivo biológico, unindo diversidade mineral, compostos bioativos e alta atividade microbiológica sob orientação agronômica.",
    products: [
      {
        index: "01",
        category: "Biofertilizante líquido",
        name: "JLF · BKM Flowers",
        paragraphs: [
          "Biofertilizante líquido elaborado a partir de uma combinação diversificada de frutas, flores, inoculantes microbiológicos e fontes minerais naturais, como gesso agrícola, pó de rocha e cinza de madeira.",
          "Sua formulação reúne compostos orgânicos de origem vegetal e minerais, buscando oferecer uma ampla diversidade de nutrientes e substâncias bioativas, além de favorecer a atividade microbiológica e o equilíbrio biológico do solo.",
        ],
      },
      {
        index: "02",
        category: "Manejo natural & preventivo",
        name: "EM5 · BKM Ferts",
        paragraphs: [
          "O EM5 BKM FERTS é um preparado líquido de origem natural, elaborado a partir de pimentas, ervas de ação repelente e microrganismos, combinando compostos vegetais e atividade microbiológica em uma formulação voltada ao manejo natural das plantas.",
          "Desenvolvido para integrar estratégias de cultivo biológico, auxilia no manejo preventivo de insetos e na proteção natural das plantas, além de complementar práticas de estímulo e equilíbrio do ambiente de cultivo.",
        ],
      },
    ],
    highlights: [
      "Nutrição completa e equilíbrio biológico do solo (JLF) integrados à proteção preventiva natural (EM5 BKM Ferts).",
      "Orientação técnica integrada com o Eng. Agrônomo Wilian Dalenogare Pereira (CREA-BA Nº 052193520-2).",
    ],
    heroImage: PORTAL_MEDIA.fertilizers,
    heroPosition: "object-[50%_52%]",
    whatsappMessage:
      "Olá! Acessei o Portal Mecura e gostaria de conhecer a curadoria BKM Ferts (Biofertilizante Líquido JLF e EM5 BKM Ferts) para cultivo em solo vivo.",
    whatsappCta: "Consultar curadoria no WhatsApp",
    siteSectionId: "equipe",
    siteSectionLabel: "Ver suporte agronômico no site",
  },
  extracoes: {
    id: "extracoes",
    index: "05",
    partner: "Bob Prensa Rosin · Solventless",
    title: "Equipamentos para Extrações",
    subtitle:
      "Prensas Rosin solventless, filtragem mícron e controle térmico de precisão para extratos puros.",
    description:
      "Em parceria com a Bob Prensa Rosin, oferecemos curadoria completa do processo de extração medicinal — da matéria-prima ao equipamento, análise e controle de temperatura — preservando terpenos voláteis e o efeito comitiva.",
    highlights: [
      "Prensas térmicas solventless Bob Prensa Rosin com controle digital de pressão e temperatura.",
      "Fluxo completo: matéria-prima selecionada, equipamento calibrado, processo e análise.",
      "Suporte consultivo sobre preservação molecular de CBD, THC, CBG e perfil terpênico.",
    ],
    heroImage: PORTAL_MEDIA.extractionRig,
    heroPosition: "object-center",
    partnerBadgeImage: PORTAL_MEDIA.extractionLogo,
    partnerBadgeLabel: "Bob Prensa Rosin",
    whatsappMessage:
      "Olá! Acessei o Portal Mecura e gostaria de receber informações sobre Equipamentos para Extrações (Bob Prensa Rosin).",
    whatsappCta: "Falar com especialista no WhatsApp",
    siteSectionId: "dados-cientificos",
    siteSectionLabel: "Ver dados científicos no site",
  },
  sementes: {
    id: "sementes",
    index: "06",
    partner: "HighBreed Seeds · Espanha → Brasil",
    title: "Banco de Sementes Nacional e Europeu",
    subtitle:
      "Genéticas estabilizadas (CBD/THC) com rastreabilidade quimiotípica via rede internacional.",
    description:
      "Acesso orientado a bancos de sementes nacionais e europeus com linhagens estabilizadas, origem documentada e consistência entre a prescrição médica, o laudo agronômico e jornadas autorizadas de cultivo medicinal.",
    highlights: [
      "Rede internacional com destaque para HighBreed Seeds (Espanha → Brasil) e quimiotipos balanceados.",
      "Rastreabilidade genética alinhada ao cálculo de fitomassa GACP e suporte para Habeas Corpus.",
      "Integração completa com a prescrição digital e laudo pericial do Instituto Mecura.",
    ],
    heroImage: PORTAL_MEDIA.seedsHighbreed,
    heroPosition: "object-center",
    whatsappMessage:
      "Olá! Acessei o Portal Mecura e gostaria de saber mais sobre o Banco de Sementes Nacional e Europeu e genéticas HighBreed Seeds.",
    whatsappCta: "Solicitar orientação no WhatsApp",
    siteSectionId: "parceiros",
    siteSectionLabel: "Ver parceiros no site",
  },
  vaporizacao: {
    id: "vaporizacao",
    index: "07",
    partner: "Cortez Imports · Redução de Danos",
    title: "Equipamentos para Vaporização de Flores e Extrações",
    subtitle:
      "Vaporizadores medicinais de convecção e e-rigs de precisão térmica para flores e concentrados.",
    description:
      "A vaporização medicinal substitui a combustão por aquecimento controlado entre 160 °C e 210 °C, liberando canabinoides e terpenos com biodisponibilidade imediata e expressiva redução de danos às vias respiratórias.",
    highlights: [
      "Linha premium de e-rigs e vaporizadores de convecção com câmara isolada de grau medicinal.",
      "Compatibilidade dedicada para flores secas, rosin e extrações puras sem combustão.",
      "Indicação personalizada conforme prescrição clínica e objetivo terapêutico do paciente.",
    ],
    heroImage: PORTAL_MEDIA.vaporizers,
    heroPosition: "object-[50%_42%]",
    whatsappMessage:
      "Olá! Acessei o Portal Mecura e gostaria de indicação de equipamentos para vaporização de flores e extrações.",
    whatsappCta: "Receber indicação no WhatsApp",
    siteSectionId: "patologias",
    siteSectionLabel: "Explorar tratamentos no site",
  },
  mentorias: {
    id: "mentorias",
    index: "08",
    partner: "O Leão da Montanha · Educação & Prática",
    title: "Mentorias · O Leão da Montanha",
    subtitle:
      "Acompanhamento estratégico, formação prática e conexão direta com o ecossistema Instituto Mecura.",
    description:
      "Mentorias conduzidas em aliança com O Leão da Montanha para pacientes, cultivadores autorizados e entusiastas que buscam clareza técnica, segurança documental e domínio responsável de ponta a ponta.",
    highlights: [
      "Orientação personalizada sobre jornada terapêutica, cultivo medicinal e boas práticas.",
      "Integração direta com o corpo clínico, agronômico e jurídico do Instituto Mecura.",
      "Comunidade ativa e acompanhamento contínuo pelo Instagram e central no WhatsApp.",
    ],
    heroImage: PORTAL_MEDIA.mentorias,
    heroPosition: "object-[50%_35%]",
    instagramUrl: "https://www.instagram.com/___l340__d4___m0nt4nh4___/",
    instagramHandle: "@___l340__d4___m0nt4nh4___",
    whatsappMessage:
      "Olá! Acessei o Portal Mecura e gostaria de saber mais sobre as Mentorias com O Leão da Montanha.",
    whatsappCta: "Quero saber sobre Mentorias",
    siteSectionId: "equipe",
    siteSectionLabel: "Conhecer equipe no site",
  },
  "pedro-nicoletti": {
    id: "pedro-nicoletti",
    index: "10",
    partner: "Pedro Nicoletti (Nico Malazartes) · Instituto Herbalista",
    title: "Consultorias, Mentorias e Extrações",
    subtitle:
      "Mais de uma década dedicada a extrações, educação e padronização em cannabis medicinal.",
    description:
      "Espaço dedicado ao acompanhamento técnico de alto nível com Pedro Nicoletti (Nico Malazartes · Instituto Herbalista), unindo consultoria estratégica, mentoria prática e protocolos avançados de extrações medicinais com foco em pureza, padronização e qualidade.",
    products: [
      {
        index: "01",
        category: "Consultoria & Mentoria",
        name: "Consultorias & Mentorias Técnicas",
        paragraphs: [
          "Orientação estratégica personalizada para pacientes, cultivadores autorizados, projetos e profissionais que buscam método, educação sólida e padronização.",
          "Mentorias práticas conduzidas com mais de uma década de experiência em cannabis medicinal, integradas ao ecossistema Instituto Mecura e Instituto Herbalista.",
        ],
      },
      {
        index: "02",
        category: "Extrações & Qualidade",
        name: "Extrações Botânicas",
        paragraphs: [
          "Acompanhamento completo em métodos de extração medicinal, seleção de matéria-prima, controle térmico, preservação de terpenos e padronização de extratos.",
          "Foco em eficiência, controle de qualidade e máxima integridade dos fitocanabinoides em cada etapa do processo.",
        ],
      },
    ],
    highlights: [
      "Mais de uma década dedicada a extrações, educação e padronização em cannabis medicinal.",
      "Consultorias técnicas e mentorias práticas com Pedro Nicoletti (Nico Malazartes · Herbalista).",
      "Protocolos especializados em extrações e controle de qualidade de espectro completo.",
    ],
    heroImage: PORTAL_MEDIA.pedroNicoletti,
    heroPosition: "object-top",
    portraitHero: true,
    whatsappMessage:
      "Olá! Acessei o Portal Mecura e gostaria de saber mais sobre Consultorias, Mentorias e Extrações com Pedro Nicoletti (Instituto Herbalista).",
    whatsappCta: "Falar sobre Consultoria & Extrações",
    siteSectionId: "dados-cientificos",
    siteSectionLabel: "Explorar ciência no site",
  },
};

function useLiveBrazilClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const weekday = new Intl.DateTimeFormat("pt-BR", { weekday: "short" })
    .format(now)
    .replace(".", "");
  const day = String(now.getDate()).padStart(2, "0");
  const month = new Intl.DateTimeFormat("pt-BR", { month: "short" })
    .format(now)
    .replace(".", "");

  return {
    time: `${hours}:${minutes}`,
    dateLine: `${weekday}, ${day} ${month}`,
  };
}

/* --- GPU-Accelerated Spotlight & Spring Interactive Atelier Card (Zero React Re-Renders on Pointer Move) --- */

interface AtelierCardProps {
  as?: "button" | "a";
  href?: string;
  onClick?: () => void;
  delayIndex?: number;
  featured?: boolean;
  className?: string;
  children: React.ReactNode;
}

const AtelierCard: React.FC<AtelierCardProps> = ({
  as = "button",
  href,
  onClick,
  delayIndex = 0,
  featured = false,
  className = "",
  children,
}) => {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const spotlightOpacity = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 240, damping: 28, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 240, damping: 28, mass: 0.4 });
  const smoothOpacity = useSpring(spotlightOpacity, { stiffness: 200, damping: 26 });

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${springX}px ${springY}px, ${
    featured ? "rgba(196, 255, 26, 0.16)" : "rgba(232, 248, 210, 0.11)"
  }, transparent 72%)`;

  const borderSheen = useMotionTemplate`radial-gradient(240px circle at ${springX}px ${springY}px, ${
    featured ? "rgba(216, 255, 110, 0.48)" : "rgba(235, 248, 224, 0.34)"
  }, transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    spotlightOpacity.set(1);
  };

  const handlePointerLeave = () => {
    spotlightOpacity.set(0);
  };

  const sharedMotionProps = {
    initial: prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    whileHover: prefersReduced ? undefined : { y: -3 },
    whileTap: prefersReduced ? undefined : { scale: 0.99 },
    transition: {
      opacity: { duration: 0.6, delay: 0.12 + delayIndex * 0.055, ease: LUXURY_EASE },
      y: { duration: 0.65, delay: 0.12 + delayIndex * 0.055, ease: LUXURY_EASE },
      scale: { duration: 0.18, ease: LUXURY_EASE },
    },
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    className: `${
      featured ? "mecura-atelier-card-featured" : "mecura-atelier-card"
    } ${className}`,
  };

  const lightLayers = !prefersReduced && (
    <>
      {/* Cursor-Tracked Surface Illumination */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] rounded-[inherit]"
        style={{ background: spotlightBg, opacity: smoothOpacity }}
      />
      {/* Subtle Cursor Edge Specular Highlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[6] rounded-[inherit] p-[1px]"
        style={{
          background: borderSheen,
          opacity: smoothOpacity,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
    </>
  );

  if (as === "a" && href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...sharedMotionProps}
      >
        {children}
        {lightLayers}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" onClick={onClick} {...sharedMotionProps}>
      {children}
      {lightLayers}
    </motion.button>
  );
};

function CardBackgroundVideo({
  videoSrc,
  posterImage,
}: {
  videoSrc: string;
  posterImage: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.defaultMuted = true;
    el.muted = true;
    el.playsInline = true;
    el.setAttribute("muted", "");
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");

    const tryPlay = () => {
      el.muted = true;
      el.play().catch(() => {});
    };

    tryPlay();

    const onGesture = () => {
      if (el.paused) tryPlay();
    };

    window.addEventListener("touchstart", onGesture, { passive: true });
    window.addEventListener("pointerdown", onGesture, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onGesture);
      window.removeEventListener("pointerdown", onGesture);
    };
  }, [videoSrc]);

  return (
    <>
      <img
        src={posterImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] pointer-events-none select-none"
      />
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        preload="auto"
        onPlaying={() => setPlaying(true)}
        onTimeUpdate={(e) => {
          if (!playing && e.currentTarget.currentTime > 0.04) {
            setPlaying(true);
          }
        }}
        className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] pointer-events-none select-none ${
          playing ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
    </>
  );
}

export function GlassEntryPortal({
  todayNewsCount,
  initialDetailKey = null,
  onActiveDetailChange,
  onEnterSite,
  onEnterNews,
  onEnterSection,
}: {
  todayNewsCount: number;
  initialDetailKey?: string | null;
  onActiveDetailChange?: (key: string | null) => void;
  onEnterSite: () => void;
  onEnterNews: () => void;
  onEnterSection: (sectionId: string) => void;
}) {
  const prefersReduced = useReducedMotion();
  const { time, dateLine } = useLiveBrazilClock();
  const [activeDetailKey, setActiveDetailKey] = useState<string | null>(
    initialDetailKey && CURATED_VERTICALS[initialDetailKey] ? initialDetailKey : null
  );
  const [detailLinkCopied, setDetailLinkCopied] = useState(false);
  const [canopyFailed, setCanopyFailed] = useState(false);

  useEffect(() => {
    onActiveDetailChange?.(activeDetailKey);
    setDetailLinkCopied(false);
  }, [activeDetailKey, onActiveDetailChange]);

  // Ambient Stage Mouse Light (GPU-only spring, zero React re-renders)
  const stageX = useMotionValue(50);
  const stageY = useMotionValue(24);
  const smoothStageX = useSpring(stageX, { stiffness: 60, damping: 24 });
  const smoothStageY = useSpring(stageY, { stiffness: 60, damping: 24 });
  const ambientGlow = useMotionTemplate`radial-gradient(64% 48% at ${smoothStageX}% ${smoothStageY}%, rgba(196, 255, 26, 0.095) 0%, rgba(28, 72, 42, 0.06) 42%, transparent 74%)`;

  const activeDetail = activeDetailKey ? CURATED_VERTICALS[activeDetailKey] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeDetailKey) {
          setActiveDetailKey(null);
        } else {
          onEnterSite();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDetailKey, onEnterSite]);

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const xPct = (e.clientX / window.innerWidth) * 100;
    const yPct = (e.clientY / window.innerHeight) * 100;
    stageX.set(xPct);
    stageY.set(yPct);
  };

  const buildWhatsappHref = (message: string) =>
    `${BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`;

  const ecosystemCards = [
    {
      id: "fertilizantes",
      index: "04",
      category: "BKM Ferts · JLF & EM5",
      title: "Os Melhores Fertilizantes do Mundo",
      desc: "Biofertilizante líquido JLF e preparado natural EM5 para solo vivo e equilíbrio biológico.",
      cta: "Explorar curadoria",
      image: PORTAL_MEDIA.fertilizers,
      imgPos: "object-[50%_54%]",
      spanClass: "lg:col-span-5",
      href: undefined as string | undefined,
      isVideo: false,
    },
    {
      id: "extracoes",
      index: "05",
      category: "Bob Prensa Rosin · Solventless",
      title: "Equipamentos para Extrações",
      desc: "Prensas térmicas solventless com controle de pressão e preservação de terpenos.",
      cta: "Explorar curadoria",
      image: PORTAL_MEDIA.extractionRig,
      imgPos: "object-center",
      spanClass: "lg:col-span-7",
      href: undefined as string | undefined,
      isVideo: true,
    },
    {
      id: "sementes",
      index: "06",
      category: "HighBreed Seeds · Espanha → Brasil",
      title: "Banco de Sementes Nacional e Europeu",
      desc: "Genéticas estabilizadas CBD/THC com rastreabilidade quimiotípica internacional.",
      cta: "Explorar curadoria",
      image: PORTAL_MEDIA.seedsHighbreed,
      imgPos: "object-center",
      spanClass: "lg:col-span-7",
      href: undefined as string | undefined,
      isVideo: false,
    },
    {
      id: "vaporizacao",
      index: "07",
      category: "Cortez Imports · Redução de Danos",
      title: "Equipamentos para Vaporização",
      desc: "Vaporizadores de convecção medicinal e e-rigs para flores e extrações sem combustão.",
      cta: "Explorar curadoria",
      image: PORTAL_MEDIA.vaporizers,
      imgPos: "object-[50%_40%]",
      spanClass: "lg:col-span-5",
      href: undefined as string | undefined,
      isVideo: false,
    },
    {
      id: "mentorias",
      index: "08",
      category: "O Leão da Montanha · Formação",
      title: "Mentorias · O Leão da Montanha",
      desc: "Orientação prática, jornada terapêutica e conexão direta com o ecossistema Mecura.",
      cta: "Conhecer mentoria",
      image: PORTAL_MEDIA.mentorias,
      imgPos: "object-[50%_34%]",
      spanClass: "lg:col-span-6",
      href: undefined as string | undefined,
      isVideo: false,
    },
    {
      id: "brocolis",
      index: "09",
      category: "São Paulo · Comunidade & Cultura",
      title: "O Melhor Club de São Paulo · Brocolis",
      desc: "Cultura, comunidade e experiências exclusivas no Brocolis Club.",
      cta: "Acessar Brocolis Club",
      image: PORTAL_MEDIA.brocolisClub,
      imgPos: "object-center",
      spanClass: "lg:col-span-6",
      href: BROCOLIS_CLUB_URL,
      isVideo: false,
    },
    {
      id: "pedro-nicoletti",
      index: "10",
      category: "Pedro Nicoletti · Instituto Herbalista",
      title: "Consultorias, Mentorias e Extrações",
      desc: "Nico Malazartes — mais de uma década dedicada a extrações, educação e padronização em cannabis medicinal.",
      cta: "Ver consultoria e extrações",
      image: PORTAL_MEDIA.pedroNicoletti,
      imgPos: "object-top",
      spanClass: "md:col-span-2 lg:col-span-12",
      href: undefined as string | undefined,
      isVideo: false,
      isPortraitFeature: true,
    },
  ];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Portal de Entrada Instituto Mecura"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.015,
        filter: "blur(10px)",
        transition: { duration: 0.48, ease: LUXURY_EASE },
      }}
      onPointerMove={handleStageMove}
      className="fixed inset-0 z-[70] overflow-y-auto overscroll-contain mecura-custom-scroll bg-[#050907] text-[#f4f7f4]"
    >
      {/* Full-Bleed Architectural Botanical Atmosphere */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {!canopyFailed ? (
          <img
            src={botanicalCanopyImg}
            alt=""
            aria-hidden="true"
            onError={() => setCanopyFailed(true)}
            className="w-full h-full object-cover object-center opacity-[0.34] saturate-[0.85] mecura-canopy-drift"
          />
        ) : (
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_top_left,#18301e_0%,#08120c_55%,#050907_100%)]" />
        )}

        {/* Deep Obsidian Veil for Museum-Grade Legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5, 10, 7, 0.72) 0%, rgba(5, 9, 7, 0.84) 48%, rgba(4, 8, 6, 0.96) 100%)",
          }}
        />

        {/* Cursor-Responsive Atmospheric Spotlight */}
        <motion.div className="absolute inset-0" style={{ background: ambientGlow }} />

        {/* Subtle Film Grain */}
        <div className="absolute inset-0 mecura-portal-grain" />
      </div>

      {/* Main Architectural Container (No Outer Box-in-Box) */}
      <div className="relative z-10 min-h-[100dvh] w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-9 flex flex-col">
        {/* Quiet Architectural Top Bar */}
        <motion.header
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="flex items-center justify-between gap-6 pb-5 border-b border-white/[0.08]"
        >
          <div className="flex items-center gap-4 min-w-0">
            <span className="font-display text-xl sm:text-2xl font-medium tracking-[0.14em] text-white whitespace-nowrap shrink-0">
              {BRAND.shortName}
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block h-3.5 w-px bg-white/15 shrink-0"
            />
            <span className="hidden sm:inline text-xs font-normal text-white/55 tracking-[0.01em] truncate">
              Medicina Canabinoide Integrativa
            </span>
          </div>

          <div className="flex items-center gap-5 sm:gap-6 shrink-0">
            <div className="hidden md:flex items-center gap-2.5 text-xs text-white/55 tabular-nums whitespace-nowrap">
              <span className="font-medium text-white/85">{time}</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="capitalize">{dateLine}</span>
            </div>

            <button
              type="button"
              onClick={onEnterSite}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] hover:border-white/[0.24] text-xs font-medium text-white/90 hover:text-white transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Entrar no site</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#d4f86b] transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.header>

        {/* Sculptural Editorial Hero Masthead */}
        <section className="pt-8 sm:pt-11 pb-8 sm:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
          <div className="lg:col-span-8">
            <div className="overflow-hidden">
              <motion.h1
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: "0%" }}
                transition={{ duration: 0.78, delay: 0.05, ease: LUXURY_EASE }}
                className="font-display text-[2.45rem] sm:text-[3.4rem] lg:text-[4.15rem] font-normal leading-[0.98] tracking-[-0.025em] text-white"
              >
                A pureza da{" "}
                <span className="italic font-normal text-[#d6f972]">natureza</span>,
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.p
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: "0%" }}
                transition={{ duration: 0.78, delay: 0.14, ease: LUXURY_EASE }}
                className="font-display text-[2.45rem] sm:text-[3.4rem] lg:text-[4.15rem] font-normal leading-[0.98] tracking-[-0.025em] text-white/88"
              >
                em um só acesso.
              </motion.p>
            </div>
          </div>

          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.22, ease: LUXURY_EASE }}
            className="lg:col-span-4 lg:pb-1.5"
          >
            <p className="text-[13.5px] sm:text-[14.5px] font-light text-white/64 leading-relaxed max-w-sm">
              Escolha seu ponto de partida — experiência institucional, telemedicina
              imediata, redação ao vivo ou nossa curadoria técnica.
            </p>
          </motion.div>
        </section>

        {/* ACT 1: Flagship Asymmetric Stage (01 Large Left + 02 & 03 Refined Right Stack) */}
        <section
          aria-label="Acessos principais"
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5"
        >
          {/* 01 · Site Oficial (Dominant Architectural Feature Card) */}
          <AtelierCard
            as="button"
            onClick={onEnterSite}
            delayIndex={0}
            className="lg:col-span-6 group text-left rounded-[22px] overflow-hidden min-h-[260px] sm:min-h-[320px] lg:min-h-[388px] flex flex-col justify-between p-6 sm:p-8 cursor-pointer"
          >
            <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
              <CardBackgroundVideo
                videoSrc={PORTAL_MEDIA.officialSiteVideo}
                posterImage={PORTAL_MEDIA.officialSitePoster}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040906]/95 via-[#06100a]/46 to-[#040906]/26 transition-opacity duration-500 group-hover:opacity-90" />
            </div>

            <div className="relative z-10 flex items-center justify-between text-xs text-white/68">
              <span className="font-normal tracking-[0.02em]">
                <span className="text-[#d6f972] tabular-nums mr-2">01</span>
                Instituto Mecura
              </span>
              <span className="text-[11px] text-white/48 transition-colors duration-300 group-hover:text-white/80">
                Experiência completa
              </span>
            </div>

            <div className="relative z-10 mt-auto pt-12 max-w-md">
              <h2 className="font-sans text-[1.65rem] sm:text-[2rem] font-medium leading-[1.12] tracking-[-0.028em] text-white transition-colors duration-300 group-hover:text-[#e8ff9c]">
                Site Oficial
              </h2>
              <p className="mt-2 text-[13.5px] sm:text-sm font-light text-white/72 leading-relaxed">
                Conheça o aplicativo, planos clínicos, evidências científicas,
                associações parceiras e respaldo jurídico.
              </p>
              <div className="mt-5 pt-4 border-t border-white/[0.11] flex items-center justify-between">
                <span className="text-xs sm:text-[13px] font-medium text-white/90 group-hover:text-[#d6f972] transition-colors">
                  Acessar site completo
                </span>
                <ArrowRight className="w-4 h-4 text-[#d6f972] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
              </div>
            </div>
          </AtelierCard>

          {/* Right Column: 02 Consulta Imediata + 03 Notícias do Mundo Canábico */}
          <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-5">
            {/* 02 · Consulta Imediata (Primary Clinical Action) */}
            <AtelierCard
              as="a"
              href={BRAND.appUrl}
              delayIndex={1}
              featured
              className="group flex-1 text-left rounded-[22px] overflow-hidden min-h-[184px] flex flex-col justify-between p-6 sm:p-7 cursor-pointer"
            >
              <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={PORTAL_MEDIA.consultationStudio}
                  alt=""
                  className="w-full h-full object-cover object-[68%_45%] opacity-70 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] group-hover:opacity-82 pointer-events-none select-none"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#050d08]/95 via-[#07150c]/82 to-[#06120a]/35" />
              </div>

              <div className="relative z-10 flex items-center justify-between text-xs text-white/70">
                <span>
                  <span className="text-[#c4ff1a] tabular-nums mr-2">02</span>
                  Telemedicina · 5 a 45 min
                </span>
                <span className="text-[11px] font-medium text-[#c4ff1a]">
                  ANVISA RDC 660
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-5 max-w-md">
                <h2 className="font-sans text-[1.4rem] sm:text-[1.6rem] font-medium leading-[1.15] tracking-[-0.025em] text-white">
                  Consulta Imediata
                </h2>
                <p className="mt-1.5 text-[13px] font-light text-white/75 leading-relaxed">
                  Receita digital ICP-Brasil e laudo médico com prescritores
                  especialistas pelo aplicativo Mecura.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#c4ff1a]">
                  <span>Iniciar consulta no aplicativo</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </AtelierCard>

            {/* 03 · Notícias do Mundo Canábico */}
            <AtelierCard
              as="button"
              onClick={onEnterNews}
              delayIndex={2}
              className="group flex-1 text-left rounded-[22px] overflow-hidden min-h-[184px] flex flex-col justify-between p-6 sm:p-7 cursor-pointer"
            >
              <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={PORTAL_MEDIA.newsCollage}
                  alt=""
                  className="w-full h-full object-cover object-[70%_62%] opacity-60 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] group-hover:opacity-74 pointer-events-none select-none"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#050a07]/96 via-[#060f0a]/84 to-[#050c08]/40" />
              </div>

              <div className="relative z-10 flex items-center justify-between text-xs text-white/65">
                <span>
                  <span className="text-[#d6f972] tabular-nums mr-2">03</span>
                  Redação ao vivo
                </span>
                {todayNewsCount > 0 && (
                  <span className="text-[11px] text-white/72 tabular-nums">
                    {todayNewsCount} publicações hoje
                  </span>
                )}
              </div>

              <div className="relative z-10 mt-auto pt-5 max-w-md">
                <h2 className="font-sans text-[1.4rem] sm:text-[1.6rem] font-medium leading-[1.15] tracking-[-0.025em] text-white transition-colors duration-300 group-hover:text-[#e8ff9c]">
                  Notícias do Mundo Canábico
                </h2>
                <p className="mt-1.5 text-[13px] font-light text-white/70 leading-relaxed">
                  Mais de 30 portais, grande imprensa e estudos PubMed do Brasil e do
                  mundo em português.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-white/90 group-hover:text-[#d6f972] transition-colors">
                  <span>Abrir redação agora</span>
                  <ArrowUpRight className="w-4 h-4 text-[#d6f972] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </AtelierCard>
          </div>
        </section>

        {/* Quiet Editorial Section Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: LUXURY_EASE }}
          className="mt-10 sm:mt-12 mb-5 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-6"
        >
          <div className="flex items-baseline gap-3">
            <h2 className="font-display text-2xl sm:text-[1.75rem] font-normal tracking-[-0.015em] text-white">
              Curadoria &amp; Ecossistema
            </h2>
            <span className="hidden sm:inline text-xs font-light text-white/48">
              Parceiros selecionados em nutrição, extração, genética e cultura
            </span>
          </div>
          <span className="text-xs text-white/42 tabular-nums whitespace-nowrap">
            04 — 10
          </span>
        </motion.div>

        {/* ACT 2: Asymmetric Editorial Gallery (5/7, 7/5, and Stacked 7 + Portrait 5 Finale) */}
        <section
          aria-label="Curadoria e Ecossistema"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5"
        >
          {ecosystemCards.slice(0, 4).map((card, idx) => (
            <AtelierCard
              key={card.id}
              as={card.href ? "a" : "button"}
              href={card.href}
              onClick={card.href ? undefined : () => setActiveDetailKey(card.id)}
              delayIndex={3 + idx}
              className={`${card.spanClass} group text-left rounded-[20px] overflow-hidden min-h-[212px] sm:min-h-[228px] flex flex-col justify-between p-5 sm:p-6 cursor-pointer`}
            >
              <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
                {card.isVideo ? (
                  <CardBackgroundVideo
                    videoSrc={PORTAL_MEDIA.extractionVideo}
                    posterImage={PORTAL_MEDIA.extractionRig}
                  />
                ) : (
                  <img
                    src={card.image}
                    alt=""
                    className={`w-full h-full object-cover ${card.imgPos} opacity-80 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:opacity-92 pointer-events-none select-none`}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#040806]/96 via-[#050b08]/64 to-[#040906]/24" />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-3 text-[11.5px] text-white/70">
                <span className="truncate">
                  <span className="text-[#d6f972] tabular-nums mr-2">{card.index}</span>
                  {card.category}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/45 group-hover:text-[#d6f972] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </div>

              <div className="relative z-10 mt-auto pt-10 max-w-lg">
                <h3 className="font-sans text-[1.18rem] sm:text-[1.32rem] font-medium leading-[1.18] tracking-[-0.022em] text-white transition-colors duration-300 group-hover:text-[#e8ff9c]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] sm:text-[13px] font-light text-white/70 leading-relaxed line-clamp-2">
                  {card.desc}
                </p>
                <div className="mt-3.5 flex items-center gap-2 text-xs font-medium text-white/80 group-hover:text-[#d6f972] transition-colors">
                  <span>{card.cta}</span>
                  <span
                    aria-hidden="true"
                    className="block h-px w-5 bg-white/30 group-hover:w-8 group-hover:bg-[#d6f972] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>
              </div>
            </AtelierCard>
          ))}

          {/* Finale Bento Row: Stacked 08 & 09 on Left + Vertical Portrait 10 (Pedro Nicoletti) on Right */}
          <div className="col-span-full grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            <div className="md:col-span-6 lg:col-span-7 flex flex-col gap-4 sm:gap-5">
              {ecosystemCards.slice(4, 6).map((card, idx) => (
                <AtelierCard
                  key={card.id}
                  as={card.href ? "a" : "button"}
                  href={card.href}
                  onClick={card.href ? undefined : () => setActiveDetailKey(card.id)}
                  delayIndex={7 + idx}
                  className="group flex-1 text-left rounded-[20px] overflow-hidden min-h-[218px] sm:min-h-[236px] flex flex-col justify-between p-5 sm:p-6 cursor-pointer"
                >
                  <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
                    <img
                      src={card.image}
                      alt=""
                      className={`w-full h-full object-cover ${card.imgPos} opacity-80 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:opacity-92 pointer-events-none select-none`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040806]/96 via-[#050b08]/64 to-[#040906]/24" />
                  </div>

                  <div className="relative z-10 flex items-center justify-between gap-3 text-[11.5px] text-white/70">
                    <span className="truncate">
                      <span className="text-[#d6f972] tabular-nums mr-2">{card.index}</span>
                      {card.category}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/45 group-hover:text-[#d6f972] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </div>

                  <div className="relative z-10 mt-auto pt-10 max-w-lg">
                    <h3 className="font-sans text-[1.18rem] sm:text-[1.32rem] font-medium leading-[1.18] tracking-[-0.022em] text-white transition-colors duration-300 group-hover:text-[#e8ff9c]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] sm:text-[13px] font-light text-white/70 leading-relaxed line-clamp-2">
                      {card.desc}
                    </p>
                    <div className="mt-3.5 flex items-center gap-2 text-xs font-medium text-white/80 group-hover:text-[#d6f972] transition-colors">
                      <span>{card.cta}</span>
                      <span
                        aria-hidden="true"
                        className="block h-px w-5 bg-white/30 group-hover:w-8 group-hover:bg-[#d6f972] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                    </div>
                  </div>
                </AtelierCard>
              ))}
            </div>

            {ecosystemCards[6] && (() => {
              const pedro = ecosystemCards[6];
              return (
                <AtelierCard
                  key={pedro.id}
                  as="button"
                  onClick={() => setActiveDetailKey(pedro.id)}
                  delayIndex={9}
                  className="md:col-span-6 lg:col-span-5 group text-left rounded-[22px] overflow-hidden min-h-[460px] sm:min-h-[500px] md:min-h-full h-full flex flex-col justify-between p-5 sm:p-6 cursor-pointer"
                >
                  <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden bg-[#1a0d2a]">
                    <img
                      src={pedro.image}
                      alt="Pedro Nicoletti — Nico Malazartes · Especialista em Extrações · Instituto Herbalista"
                      className="w-full h-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] pointer-events-none select-none"
                    />
                    <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#07050c]/75 via-[#07050c]/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#05080a]/96 via-[#080710]/74 to-transparent" />
                  </div>

                  <div className="relative z-10 flex items-center justify-between gap-3 text-[11.5px] text-white/80">
                    <span className="truncate">
                      <span className="text-[#d6f972] tabular-nums mr-2">{pedro.index}</span>
                      {pedro.category}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-[#d6f972] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </div>

                  <div className="relative z-10 mt-auto pt-44 sm:pt-52">
                    <h3 className="font-sans text-[1.28rem] sm:text-[1.45rem] font-medium leading-[1.15] tracking-[-0.024em] text-white transition-colors duration-300 group-hover:text-[#e8ff9c]">
                      {pedro.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] sm:text-[13px] font-light text-white/76 leading-relaxed line-clamp-2">
                      {pedro.desc}
                    </p>
                    <div className="mt-3.5 pt-3 border-t border-white/[0.12] flex items-center gap-2 text-xs font-medium text-white/90 group-hover:text-[#d6f972] transition-colors">
                      <span>{pedro.cta}</span>
                      <span
                        aria-hidden="true"
                        className="block h-px w-6 bg-white/35 group-hover:w-10 group-hover:bg-[#d6f972] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                    </div>
                  </div>
                </AtelierCard>
              );
            })()}
          </div>
        </section>

        {/* Quiet Editorial Footer */}
        <footer className="mt-10 sm:mt-12 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1">
            <span className="font-display text-sm tracking-[0.12em] text-white/85">
              {BRAND.shortName}
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>ANVISA RDC nº 660/2022</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>LGPD</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>CFM</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/65 hover:text-[#d6f972] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{BRAND.instagramHandle}</span>
            </a>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/65 hover:text-[#d6f972] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </footer>
      </div>

      {/* Curated Vertical Detail Sheet for 04–08 */}
      <AnimatePresence>
        {activeDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            onClick={() => setActiveDetailKey(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[80] bg-black/74 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto mecura-custom-scroll"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.38, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className={`mecura-liquid-sheet relative w-full ${
                activeDetail.products ? "max-w-2xl" : "max-w-xl"
              } max-h-[90dvh] overflow-y-auto overscroll-contain mecura-custom-scroll rounded-[24px] text-white my-auto`}
            >
              {/* Photographic Header */}
              <div
                className={`relative ${
                  activeDetail.portraitHero ? "h-72 sm:h-80 bg-[#150b22]" : "h-52 sm:h-60 bg-[#06100a]"
                } w-full overflow-hidden shrink-0`}
              >
                {activeDetail.portraitHero ? (
                  <>
                    <img
                      src={activeDetail.heroImage}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-40 blur-2xl scale-110 pointer-events-none select-none"
                    />
                    <img
                      src={activeDetail.heroImage}
                      alt={activeDetail.title}
                      className="relative z-[1] w-full h-full object-contain object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 z-[2] bg-gradient-to-t from-[#08120c] via-[#08120c]/55 to-transparent pointer-events-none" />
                  </>
                ) : (
                  <>
                    <img
                      src={activeDetail.heroImage}
                      alt={activeDetail.title}
                      className={`w-full h-full object-cover ${activeDetail.heroPosition ?? "object-center"}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08120c] via-[#08120c]/30 to-black/25" />
                  </>
                )}

                {activeDetail.partnerBadgeImage && (
                  <div className="absolute bottom-4 left-6 z-10 flex items-center gap-2.5 bg-black/65 backdrop-blur-md border border-white/15 rounded-xl px-3 py-1.5">
                    <img
                      src={activeDetail.partnerBadgeImage}
                      alt={activeDetail.partnerBadgeLabel ?? ""}
                      className="w-7 h-7 rounded-lg object-cover"
                    />
                    <span className="text-xs font-medium text-white">
                      {activeDetail.partnerBadgeLabel}
                    </span>
                  </div>
                )}

                <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      const result = await copyOrShareUrl({
                        pathOrUrl: `/curadoria/${activeDetail.id}`,
                        title: `${activeDetail.title} | Instituto Mecura`,
                        text: activeDetail.subtitle,
                      });
                      if (result === "copied" || result === "shared") {
                        setDetailLinkCopied(true);
                        window.setTimeout(() => setDetailLinkCopied(false), 2200);
                      }
                    }}
                    aria-label="Copiar link direto desta curadoria"
                    className="inline-flex items-center gap-1.5 px-3 h-9 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/15 text-xs font-medium text-white/90 hover:text-[#d6f972] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {detailLinkCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#d6f972]" />
                        <span className="text-[#d6f972]">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5 text-[#d6f972]" />
                        <span>Link</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDetailKey(null)}
                    aria-label="Fechar detalhes"
                    className="w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/85 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-5">
                <p className="text-xs text-white/60">
                  <span className="text-[#d6f972] tabular-nums mr-2">
                    {activeDetail.index}
                  </span>
                  {activeDetail.partner}
                </p>

                <h3 className="mt-2 font-sans text-2xl sm:text-[1.75rem] font-medium leading-[1.15] tracking-[-0.025em] text-white">
                  {activeDetail.title}
                </h3>

                <p className="mt-2.5 text-[13.5px] sm:text-sm text-white/82 font-normal leading-relaxed">
                  {activeDetail.subtitle}
                </p>

                <p className="mt-2.5 text-[13px] sm:text-sm font-light text-white/65 leading-relaxed">
                  {activeDetail.description}
                </p>

                {activeDetail.products && activeDetail.products.length > 0 && (
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/[0.09] pt-5">
                    {activeDetail.products.map((prod) => (
                      <div
                        key={prod.name}
                        className="rounded-2xl bg-white/[0.03] border border-white/[0.09] p-4 space-y-2"
                      >
                        <p className="text-[11px] text-white/58">
                          <span className="text-[#d6f972] tabular-nums mr-1.5">
                            {prod.index}
                          </span>
                          {prod.category}
                        </p>
                        <h4 className="font-sans text-base font-semibold tracking-[-0.015em] text-white leading-tight">
                          {prod.name}
                        </h4>
                        <div className="space-y-2 pt-0.5">
                          {prod.paragraphs.map((para) => (
                            <p
                              key={para}
                              className="text-xs font-light text-white/74 leading-relaxed"
                            >
                              {para}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <ul className="mt-5 space-y-2.5 border-t border-white/[0.09] pt-5">
                  {activeDetail.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] font-light text-white/80 leading-relaxed"
                    >
                      <Check className="mt-0.5 w-3.5 h-3.5 text-[#d6f972] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
                  <a
                    href={buildWhatsappHref(activeDetail.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accent-ink text-xs sm:text-sm font-semibold hover:bg-accent-hover transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{activeDetail.whatsappCta}</span>
                  </a>

                  {activeDetail.instagramUrl && activeDetail.instagramHandle && (
                    <a
                      href={activeDetail.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.14] text-xs font-medium text-white transition-colors whitespace-nowrap"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#d6f972] shrink-0" />
                      <span>{activeDetail.instagramHandle}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      const target = activeDetail.siteSectionId;
                      setActiveDetailKey(null);
                      onEnterSection(target);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.14] text-xs sm:text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{activeDetail.siteSectionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#d6f972] shrink-0" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
