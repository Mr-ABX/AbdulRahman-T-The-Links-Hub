import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Copy,
  QrCode,
  AppWindow,
  FolderGit2,
  Rocket,
  BookOpen,
} from "lucide-react";
import { ASSET_LINKS } from "../../constants/assets";
import { Category } from "../../types";
import { cn } from "../../lib/utils";
import { LiquidCapsule } from "../shared/LiquidCapsule";

export type LinkTreeViewMode = "linktree" | "bento";

/* -------------------------------------------------------------------------- */
/*  Original Authentic Platform & Website Brand Icons                         */
/* -------------------------------------------------------------------------- */

const WebsiteFavicon = ({
  src,
  alt,
  fallback,
  rounded = "rounded-xl",
  bordered = false,
}: {
  src: string;
  alt: string;
  fallback: React.ReactNode;
  rounded?: string;
  bordered?: boolean;
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallback}</>;
  }

  return (
    <div
      className={cn(
        "w-10 h-10 flex items-center justify-center overflow-hidden shrink-0",
        rounded,
        bordered ? "border border-white/15 bg-white/[0.04]" : ""
      )}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-7 h-7 object-contain"
      />
    </div>
  );
};

const InstagramBrandIcon = () => (
  <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
    <defs>
      <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
        <stop offset="0%" stopColor="#FDF497" />
        <stop offset="5%" stopColor="#FDF497" />
        <stop offset="45%" stopColor="#FD5949" />
        <stop offset="60%" stopColor="#D6249F" />
        <stop offset="90%" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect width="40" height="40" rx="11" fill="url(#igGrad)" />
    <rect
      x="9.5"
      y="9.5"
      width="21"
      height="21"
      rx="6.2"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="2.3"
    />
    <circle cx="20" cy="20" r="5" fill="none" stroke="#FFFFFF" strokeWidth="2.3" />
    <circle cx="26.5" cy="13.5" r="1.4" fill="#FFFFFF" />
  </svg>
);

const LinkedInBrandIcon = () => (
  <div className="w-10 h-10 rounded-xl bg-[#0A66C2] border border-white/20 flex items-center justify-center shrink-0">
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.36 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  </div>
);

const XBrandIcon = () => (
  <div className="w-10 h-10 rounded-xl bg-black border border-white/20 flex items-center justify-center shrink-0">
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
      <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  </div>
);

const WhatsAppBrandIcon = () => (
  <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="#25D366" />
    <path
      fill="#FFFFFF"
      d="M27.3 23.7c-.4-.2-2.3-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.4.6-.7.2-.2.3-.4.4-.7.1-.2.1-.5 0-.7-.1-.2-.8-2-1.2-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.4 3.6 1.6 3.8c.2.2 2.7 4.1 6.5 5.8.9.4 1.6.6 2.2.8.9.3 1.8.2 2.4.1.7-.1 2.3-.9 2.6-1.8.3-.9.3-1.7.2-1.8-.1-.2-.4-.3-.8-.5z"
    />
  </svg>
);

const GitHubBrandIcon = () => (
  <div className="w-10 h-10 rounded-xl bg-[#161b22] border border-white/20 flex items-center justify-center shrink-0">
    <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 fill-white" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  </div>
);

const GmailBrandIcon = () => (
  <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
    <path fill="#4285F4" d="M6 12.5V29c0 1.1.9 2 2 2h4V17.5L6 12.5z" />
    <path fill="#34A853" d="M34 12.5V29c0 1.1-.9 2-2 2h-4V17.5l6-5z" />
    <path fill="#FBBC05" d="M28 17.5V9.8l6-2.8v5.5l-6 5z" />
    <path fill="#EA4335" d="M12 17.5L20 23.5l8-6v-7.7L20 15.8l-8-6v7.7z" />
    <path fill="#C5221F" d="M6 12.5V9.8c0-2.1 2.3-3.3 4-2l2 1.5v8.2l-6-5z" />
  </svg>
);

const CalendlyBrandIcon = () => (
  <WebsiteFavicon
    src="https://calendly.com/favicon.ico"
    alt="Calendly"
    fallback={
      <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#006BFF" />
        <path
          d="M25.5 23.5A6.5 6.5 0 1 1 25.5 16.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </svg>
    }
  />
);

const BeehiivBrandIcon = () => (
  <WebsiteFavicon
    src="https://www.beehiiv.com/favicon.ico"
    alt="Beehiiv"
    fallback={
      <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#FF6719" />
        <path
          d="M20 9l7.5 4.3v8.7L20 26.3 12.5 22v-8.7L20 9zm0 4.5l-3.8 2.2v4.4L20 22.3l3.8-2.2v-4.4L20 13.5z"
          fill="#FFFFFF"
        />
      </svg>
    }
  />
);

const InfniTBrandIcon = () => (
  <WebsiteFavicon
    src={ASSET_LINKS.infnitLogoSvg}
    alt="INFNI-T"
    bordered
    fallback={
      <div className="w-10 h-10 rounded-xl bg-[#0d0d16] border border-white/15 flex items-center justify-center p-2 shrink-0">
        <svg viewBox="0 0 30 25" className="w-full h-full" fill="none" aria-hidden="true">
          <path d="M12.3449 0.0010544L0 12.346L12.3449 24.6909V17.8197L6.87121 12.346L12.3449 6.87226V0.0010544Z" fill="#FFFFFF" />
          <path d="M17.3528 17.8207L22.8276 12.346L17.3528 6.87121V0L29.6988 12.346L17.3528 24.6919V17.8207Z" fill="#FFFFFF" />
          <path d="M14.8518 17.3333L9.86444 12.346L14.8518 7.35867L19.8391 12.346L14.8518 17.3333Z" fill="#DF2E38" />
        </svg>
      </div>
    }
  />
);

const XBuildsBrandIcon = () => (
  <WebsiteFavicon
    src="https://launcher.xbuilds.online/favicon.ico"
    alt="XBuilds Launcher"
    bordered
    fallback={
      <div className="w-10 h-10 rounded-xl bg-[#14141d] border border-white/20 flex items-center justify-center shrink-0">
        <Rocket size={19} className="text-amber-400" />
      </div>
    }
  />
);

const PortfolioV2BrandIcon = () => (
  <WebsiteFavicon
    src="https://ab-folio-portal-v2.vercel.app/favicon.ico"
    alt="Portfolio Portal V2"
    bordered
    fallback={
      <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#0EA5E9" />
        <path
          d="M20 9l9 5.2v11.6L20 31l-9-5.2V14.2L20 9z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.3"
        />
        <circle cx="20" cy="20" r="3.2" fill="#FFFFFF" />
      </svg>
    }
  />
);

const MainWebsiteBrandIcon = () => (
  <div className="w-10 h-10 rounded-xl bg-[#14141d] border border-white/20 flex items-center justify-center p-2 shrink-0">
    <img
      src={ASSET_LINKS.logo1Svg}
      alt="Abdulrahman-T"
      referrerPolicy="no-referrer"
      className="w-full h-full object-contain"
    />
  </div>
);

interface LinkRowItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  icon: React.ReactNode;
  href?: string;
  onClick?: () => void;
}

export const LinkTreePage = ({
  setActiveTab,
  viewMode,
}: {
  setActiveTab: (tab: Category) => void;
  viewMode: LinkTreeViewMode;
  setViewMode?: (mode: LinkTreeViewMode) => void;
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/link-tree`
      : "https://abdulrahman-t.web.app/link-tree";

  const handleCopyShareUrl = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  /* -------------------- Link Tree View Data (Same Order) -------------------- */
  const socialsAndConnectRows: LinkRowItem[] = [
    {
      id: "whatsapp-row",
      title: "WhatsApp Direct",
      subtitle: "Message directly for web builds, SaaS MVPs & AI automation",
      meta: "wa.me · Direct Project Chat",
      icon: <WhatsAppBrandIcon />,
      href: "https://wa.me/923094506904",
    },
    {
      id: "instagram-row",
      title: "Instagram",
      subtitle: "Follow daily UI craft, builds & send a quick DM",
      meta: "instagram.com · @abdulrahman.toor",
      icon: <InstagramBrandIcon />,
      href: "https://www.instagram.com/abdulrahman.toor/",
    },
    {
      id: "linkedin-row",
      title: "LinkedIn",
      subtitle: "Professional background, partnerships & founder network",
      meta: "linkedin.com · in/abdulrahman-t",
      icon: <LinkedInBrandIcon />,
      href: "https://www.linkedin.com/in/abdulrahman-t/",
    },
    {
      id: "x-row",
      title: "X / Twitter",
      subtitle: "Thoughts on AI engineering, SaaS & product design",
      meta: "x.com · @Mr_AbdulrahmanT",
      icon: <XBrandIcon />,
      href: "https://x.com/Mr_AbdulrahmanT",
    },
    {
      id: "github-row",
      title: "GitHub",
      subtitle: "Open-source repositories, AI tools & developer packages",
      meta: "github.com · @Mr-ABX",
      icon: <GitHubBrandIcon />,
      href: "https://github.com/Mr-ABX/",
    },
    {
      id: "calendly-row",
      title: "Book a 15-Min Discovery Call",
      subtitle: "Pick a time slot for a free strategy or automation call",
      meta: "calendly.com · Free Consultation",
      icon: <CalendlyBrandIcon />,
      href: "https://calendly.com/digital-b3asts/quick-free-consultation",
    },
    {
      id: "email-row",
      title: "Direct Email",
      subtitle: "Send inquiries, briefs, or collaboration details",
      meta: "abdulrahmant.official@gmail.com",
      icon: <GmailBrandIcon />,
      href: "mailto:abdulrahmant.official@gmail.com",
    },
  ];

  const freeResourcesRows: LinkRowItem[] = [
    {
      id: "beehiiv-row",
      title: "Beehiiv Blog & Newsletter",
      subtitle: "Free AI engineering guides, n8n playbooks & weekly dispatches",
      meta: "beehiiv.com · Free Content & Notes",
      icon: <BeehiivBrandIcon />,
      href: "https://beehiiv.com",
    },
    {
      id: "free-resources-row",
      title: "Free Resources Hub",
      subtitle: "Curated templates, prompts & creator toolkits on my website",
      meta: "abdulrahman-t.web.app/resources",
      icon: (
        <div className="w-10 h-10 rounded-xl bg-[#14141d] border border-white/15 flex items-center justify-center shrink-0">
          <BookOpen size={18} className="text-emerald-400" />
        </div>
      ),
      onClick: () => setActiveTab("Resources"),
    },
  ];

  const workAndPortalsRows: LinkRowItem[] = [
    {
      id: "home-row",
      title: "Official Website (Home)",
      subtitle: "Explore the full studio portfolio, services & client reviews",
      meta: "abdulrahman-t.web.app",
      icon: <MainWebsiteBrandIcon />,
      onClick: () => setActiveTab("Home"),
    },
    {
      id: "infnit-row",
      title: "INFNI-T Agency",
      subtitle: "AI digital ecosystem & multidisciplinary agency",
      meta: "infni-t.online",
      icon: <InfniTBrandIcon />,
      href: "https://infni-t.online",
    },
    {
      id: "portfoliov2-row",
      title: "Portfolio Portal V2",
      subtitle: "Interactive web design & 3D spatial showcase",
      meta: "ab-folio-portal-v2.vercel.app",
      icon: <PortfolioV2BrandIcon />,
      href: "https://ab-folio-portal-v2.vercel.app/",
    },
    {
      id: "xbuilds-row",
      title: "XBuilds Launcher",
      subtitle: "Central launcher portal for my web tools & live builds",
      meta: "launcher.xbuilds.online",
      icon: <XBuildsBrandIcon />,
      href: "https://launcher.xbuilds.online",
    },
    {
      id: "projects-row",
      title: "Selected Work & Projects",
      subtitle: "Client websites, SaaS platforms & commercial motion reels",
      meta: "Portfolio · All Projects",
      icon: (
        <div className="w-10 h-10 rounded-xl bg-[#14141d] border border-white/15 flex items-center justify-center shrink-0">
          <FolderGit2 size={18} className="text-sky-400" />
        </div>
      ),
      onClick: () => setActiveTab("Projects"),
    },
    {
      id: "apps-row",
      title: "INFNI-T' Labz & Apps",
      subtitle: "Interactive AI tools, utilities & software products",
      meta: "Apps · Products Catalog",
      icon: (
        <div className="w-10 h-10 rounded-xl bg-[#14141d] border border-white/15 flex items-center justify-center shrink-0">
          <AppWindow size={18} className="text-purple-400" />
        </div>
      ),
      onClick: () => setActiveTab("Apps"),
    },
  ];

  /* -------------------- Shared Helpers -------------------- */
  const renderSectionHeader = (title: string, ctaLabel = "Connect with me") => (
    <div className="flex items-center justify-between gap-3 px-0.5">
      <h2 className="text-sm sm:text-base font-semibold text-white/90 tracking-tight">
        {title}
      </h2>
      <button
        type="button"
        onClick={() => setActiveTab("Connect")}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white text-white/75 hover:text-black border border-white/[0.1] text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <span>{ctaLabel}</span>
        <ArrowRight size={12} />
      </button>
    </div>
  );

  const renderLinkRow = (item: LinkRowItem) => {
    const content = (
      <div className="w-full flex items-center justify-between gap-4 px-4 py-3.5 rounded-2xl bg-[#0d0d14] border border-white/[0.08] hover:border-white/[0.2] hover:bg-[#12121b] transition-all duration-200 group shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:-translate-y-0.5 active:translate-y-0">
        <div className="flex items-center gap-3.5 min-w-0">
          {item.icon}
          <div className="min-w-0 text-left">
            <div className="text-sm font-semibold text-white tracking-tight truncate">
              {item.title}
            </div>
            <div className="text-xs text-white/55 truncate mt-0.5">
              {item.subtitle}
            </div>
            <div className="text-[11px] font-mono text-white/35 truncate mt-1">
              {item.meta}
            </div>
          </div>
        </div>

        <div className="w-9 h-9 rounded-full bg-white/[0.04] group-hover:bg-white text-white/50 group-hover:text-black flex items-center justify-center transition-all duration-200 shrink-0">
          {item.href ? (
            <ArrowUpRight size={15} strokeWidth={2} />
          ) : (
            <ArrowRight size={15} strokeWidth={2} />
          )}
        </div>
      </div>
    );

    if (item.href) {
      return (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noreferrer noopener"
          className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-2xl"
        >
          {content}
        </a>
      );
    }

    return (
      <button
        key={item.id}
        type="button"
        onClick={item.onClick}
        className="w-full block text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-2xl"
      >
        {content}
      </button>
    );
  };

  const renderAvatar = (sizeClasses: string) => (
    <div
      className={cn(
        "rounded-full overflow-hidden bg-[#12121c] ring-1 ring-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.75)] flex items-center justify-center shrink-0",
        sizeClasses
      )}
    >
      {!avatarError ? (
        <img
          src={ASSET_LINKS.myPfp}
          alt="Abdulrahman Toor"
          referrerPolicy="no-referrer"
          onError={() => setAvatarError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="text-3xl font-bold text-white/85 tracking-tight">
          AT
        </span>
      )}
    </div>
  );

  const renderCopyCardButton = () => (
    <button
      id="copy-linktree-url-btn"
      type="button"
      onClick={handleCopyShareUrl}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] hover:border-white/[0.22] text-xs font-medium text-white/85 hover:text-white transition-all whitespace-nowrap shrink-0 cursor-pointer"
      title="Copy direct URL for your business card QR code"
    >
      {copiedUrl ? (
        <>
          <Check size={13} className="text-emerald-400" />
          <span className="text-emerald-300">Card URL Copied</span>
        </>
      ) : (
        <>
          <QrCode size={13} className="text-white/65" />
          <span>Copy Card URL</span>
          <Copy size={11} className="text-white/40" />
        </>
      )}
    </button>
  );

  const renderSilverLiquidPill = () => (
    <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#0d0d18]/90 border border-white/[0.14] backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.16),0_8px_24px_rgba(0,0,0,0.55)]">
      <LiquidCapsule
        color1="#1E293B"
        color2="#CBD5E1"
        showOnMobile={true}
        animated={true}
        className="w-8 sm:w-9 h-3.5 sm:h-4 shadow-[0_0_14px_rgba(203,213,225,0.35)] border border-white/15"
      />
      <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-white/85">
        Studio // Links
      </span>
    </div>
  );

  const cardSurface =
    "rounded-3xl bg-[#0d0d14] border border-white/[0.08] hover:border-white/[0.2] hover:bg-[#12121b] transition-all duration-200 hover:-translate-y-1 shadow-[0_8px_30px_rgba(0,0,0,0.45)]";

  return (
    <div className="w-full max-w-[1220px] mx-auto pb-24">
      <AnimatePresence mode="wait">
        {viewMode === "linktree" ? (
          <motion.div
            key="linktree-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.32, 1] }}
            className="max-w-[560px] mx-auto space-y-10 pt-2"
          >
            {/* Open Profile Header: Avatar -> Silver Liquid Pill -> Name */}
            <div className="flex flex-col items-center text-center">
              {renderAvatar("w-28 h-28 sm:w-32 sm:h-32 mb-4")}

              <div className="mb-3">{renderSilverLiquidPill()}</div>

              <h1 className="text-3xl font-bold text-white tracking-tight">
                Abdulrahman Toor
              </h1>
              <p className="text-sm text-white/60 mt-1.5 max-w-sm leading-relaxed">
                Creative Technologist · Founder of INFNI-T · AI &amp; Web Systems
              </p>

              <div className="mt-4">{renderCopyCardButton()}</div>
            </div>

            {/* Section 1: Socials & Connect */}
            <section className="space-y-3.5">
              {renderSectionHeader("Socials & Connect")}
              <div className="space-y-2.5">
                {socialsAndConnectRows.map(renderLinkRow)}
              </div>
            </section>

            {/* Section 2: Free Resources & Blog */}
            <section className="space-y-3.5">
              {renderSectionHeader("Free Resources & Blog")}
              <div className="space-y-2.5">
                {freeResourcesRows.map(renderLinkRow)}
              </div>
            </section>

            {/* Section 3: Work, Portals & Apps */}
            <section className="space-y-3.5">
              {renderSectionHeader("Work, Portals & Apps")}
              <div className="space-y-2.5">
                {workAndPortalsRows.map(renderLinkRow)}
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="bento-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.32, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-2 md:pt-4"
          >
            {/* Left Open Profile Area: Avatar -> Silver Liquid Pill -> Name */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col items-center text-center lg:items-start lg:text-left">
              {renderAvatar("w-36 h-36 sm:w-44 sm:h-44 lg:w-48 lg:h-48")}

              <div className="mt-5 mb-3">{renderSilverLiquidPill()}</div>

              <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Abdulrahman Toor
              </h1>
              <p className="text-sm sm:text-base text-white/55 mt-2 leading-relaxed max-w-xs">
                Creative Technologist · Founder of INFNI-T · AI &amp; Spatial Web
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                {renderCopyCardButton()}
              </div>
            </aside>

            {/* Right Bento Content: Unified Monochrome Cards, Original Colored Brand Icons */}
            <div className="lg:col-span-8 space-y-12">
              {/* 1. First Row: Socials & Direct Connect */}
              <section className="space-y-4">
                {renderSectionHeader("Socials & Direct Connect")}

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4 auto-rows-[minmax(145px,auto)]">
                  {/* LinkedIn (1x1 — bordered original LinkedIn icon) */}
                  <a
                    href="https://www.linkedin.com/in/abdulrahman-t/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(cardSurface, "p-4 sm:p-5 flex flex-col justify-between group")}
                  >
                    <LinkedInBrandIcon />
                    <div className="mt-4">
                      <div className="text-sm font-semibold text-white tracking-tight">
                        Let&apos;s connect
                      </div>
                      <div className="text-xs text-white/45 truncate mt-0.5">
                        linkedin.com/in/abdulrahman-t
                      </div>
                    </div>
                  </a>

                  {/* Instagram (1x2 tall card — unboxed original Instagram squircle icon) */}
                  <a
                    href="https://www.instagram.com/abdulrahman.toor/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(
                      cardSurface,
                      "row-span-2 p-4 sm:p-5 flex flex-col justify-between group"
                    )}
                  >
                    <div>
                      <InstagramBrandIcon />
                      <div className="text-sm font-semibold text-white tracking-tight mt-3">
                        @abdulrahman.toor
                      </div>
                      <div className="text-xs text-white/45 mt-0.5">
                        instagram.com
                      </div>
                    </div>

                    {/* Clean monochrome visual highlights grid */}
                    <div className="grid grid-cols-2 gap-2 my-4">
                      {["UI Craft", "AI Systems", "3D Web", "SaaS"].map((label) => (
                        <div
                          key={label}
                          className="aspect-square rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center text-[10px] font-mono text-white/55"
                        >
                          {label}
                        </div>
                      ))}
                    </div>

                    <span className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] group-hover:bg-white text-white group-hover:text-black text-xs font-semibold w-fit transition-colors">
                      <span>Follow</span>
                      <ArrowUpRight size={12} />
                    </span>
                  </a>

                  {/* X / Twitter (1x1 — bordered original X icon) */}
                  <a
                    href="https://x.com/Mr_AbdulrahmanT"
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(cardSurface, "p-4 sm:p-5 flex flex-col justify-between group")}
                  >
                    <div>
                      <XBrandIcon />
                      <div className="text-sm font-semibold text-white tracking-tight mt-3">
                        Thoughts etc
                      </div>
                      <div className="text-xs text-white/45 truncate mt-0.5">
                        @Mr_AbdulrahmanT
                      </div>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/[0.08] group-hover:bg-white text-white/85 group-hover:text-black text-xs font-semibold w-fit transition-colors">
                      Follow
                    </span>
                  </a>

                  {/* WhatsApp (1x2 tall card — unboxed original WhatsApp green icon) */}
                  <a
                    href="https://wa.me/923094506904"
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(
                      cardSurface,
                      "row-span-2 p-4 sm:p-5 flex flex-col justify-between group"
                    )}
                  >
                    <div>
                      <WhatsAppBrandIcon />
                      <div className="text-sm font-semibold text-white tracking-tight mt-3">
                        WhatsApp Direct
                      </div>
                      <div className="text-xs text-white/45 mt-0.5">
                        Start a project chat
                      </div>
                    </div>

                    <div className="my-4 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                      <div className="text-[11px] font-mono text-white/50">
                        Direct Inquiry
                      </div>
                      <div className="text-xs text-white/75 leading-snug">
                        Web builds, SaaS MVPs &amp; n8n AI workflows.
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] group-hover:bg-white text-white group-hover:text-black text-xs font-semibold w-fit transition-colors">
                      <span>Message</span>
                      <ArrowUpRight size={12} />
                    </span>
                  </a>

                  {/* GitHub (1x1 — bordered original GitHub Octocat icon) */}
                  <a
                    href="https://github.com/Mr-ABX/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(cardSurface, "p-4 sm:p-5 flex flex-col justify-between group")}
                  >
                    <div>
                      <GitHubBrandIcon />
                      <div className="text-sm font-semibold text-white tracking-tight mt-3">
                        @Mr-ABX
                      </div>
                      <div className="text-xs text-white/45 truncate mt-0.5">
                        github.com
                      </div>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/[0.08] group-hover:bg-white text-white/85 group-hover:text-black text-xs font-semibold w-fit transition-colors">
                      Explore
                    </span>
                  </a>

                  {/* Calendly & Email Direct Row (2 cols) */}
                  <div className="col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <a
                      href="https://calendly.com/digital-b3asts/quick-free-consultation"
                      target="_blank"
                      rel="noreferrer noopener"
                      className={cn(cardSurface, "p-4 sm:p-5 flex flex-col justify-between group")}
                    >
                      <div className="flex items-start justify-between">
                        <CalendlyBrandIcon />
                        <ArrowUpRight size={15} className="text-white/35 group-hover:text-white transition-colors" />
                      </div>
                      <div className="mt-4">
                        <div className="text-sm font-semibold text-white tracking-tight">
                          Book Discovery Call
                        </div>
                        <div className="text-xs text-white/45 truncate mt-0.5">
                          calendly.com · 15-min free
                        </div>
                      </div>
                    </a>

                    <a
                      href="mailto:abdulrahmant.official@gmail.com"
                      className={cn(cardSurface, "p-4 sm:p-5 flex flex-col justify-between group")}
                    >
                      <div className="flex items-start justify-between">
                        <GmailBrandIcon />
                        <ArrowUpRight size={15} className="text-white/35 group-hover:text-white transition-colors" />
                      </div>
                      <div className="mt-4">
                        <div className="text-sm font-semibold text-white tracking-tight">
                          Direct Email
                        </div>
                        <div className="text-xs text-white/45 truncate mt-0.5">
                          abdulrahmant.official@gmail.com
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </section>

              {/* 2. Middle Section: Free Resources & Blog */}
              <section className="space-y-4">
                {renderSectionHeader("Free Resources & Blog")}

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4 auto-rows-[minmax(145px,auto)]">
                  {/* Beehiiv Blog & Newsletter (2 cols) */}
                  <a
                    href="https://beehiiv.com"
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(
                      cardSurface,
                      "col-span-2 p-5 flex flex-col justify-between group"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <BeehiivBrandIcon />
                      <ArrowUpRight size={16} className="text-white/35 group-hover:text-white transition-colors" />
                    </div>
                    <div className="mt-4">
                      <div className="text-base font-bold text-white tracking-tight">
                        Beehiiv Blog &amp; Newsletter
                      </div>
                      <div className="text-xs text-white/55 mt-1">
                        Free AI engineering guides, n8n workflow notes &amp; weekly technical dispatches.
                      </div>
                    </div>
                  </a>

                  {/* In-App Free Resources (1 col) */}
                  <button
                    type="button"
                    onClick={() => setActiveTab("Resources")}
                    className={cn(
                      cardSurface,
                      "col-span-2 sm:col-span-1 p-4 sm:p-5 flex flex-col justify-between text-left group cursor-pointer"
                    )}
                  >
                    <div className="flex items-start justify-between w-full">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0">
                        <BookOpen size={18} className="text-emerald-400" />
                      </div>
                      <ArrowRight size={15} className="text-white/35 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="mt-4">
                      <div className="text-sm font-semibold text-white tracking-tight">
                        Free Resources
                      </div>
                      <div className="text-xs text-white/45 mt-0.5">
                        Templates &amp; guides
                      </div>
                    </div>
                  </button>
                </div>
              </section>

              {/* 3. End Section: Work, Portals & Apps */}
              <section className="space-y-4">
                {renderSectionHeader("Work, Portals & Apps")}

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4 auto-rows-[minmax(145px,auto)]">
                  {/* Main Website (1x1) */}
                  <button
                    type="button"
                    onClick={() => setActiveTab("Home")}
                    className={cn(
                      cardSurface,
                      "p-4 sm:p-5 flex flex-col justify-between text-left group cursor-pointer"
                    )}
                  >
                    <div className="flex items-start justify-between w-full">
                      <MainWebsiteBrandIcon />
                      <ArrowRight size={15} className="text-white/35 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="mt-4">
                      <div className="text-sm font-semibold text-white tracking-tight">
                        Main Website
                      </div>
                      <div className="text-xs text-white/45 truncate mt-0.5">
                        abdulrahman-t.web.app
                      </div>
                    </div>
                  </button>

                  {/* INFNI-T Agency (1x1) */}
                  <a
                    href="https://infni-t.online"
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(cardSurface, "p-4 sm:p-5 flex flex-col justify-between group")}
                  >
                    <div className="flex items-start justify-between w-full">
                      <InfniTBrandIcon />
                      <ArrowUpRight size={15} className="text-white/35 group-hover:text-white transition-colors" />
                    </div>
                    <div className="mt-4">
                      <div className="text-sm font-semibold text-white tracking-tight">
                        INFNI-T Agency
                      </div>
                      <div className="text-xs text-white/45 truncate mt-0.5">
                        infni-t.online
                      </div>
                    </div>
                  </a>

                  {/* XBuilds Launcher (1x1 on sm+, full 2 cols on mobile) */}
                  <a
                    href="https://launcher.xbuilds.online"
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(
                      cardSurface,
                      "col-span-2 sm:col-span-1 p-4 sm:p-5 flex flex-col justify-between group"
                    )}
                  >
                    <div className="flex items-start justify-between w-full">
                      <XBuildsBrandIcon />
                      <ArrowUpRight size={15} className="text-white/35 group-hover:text-white transition-colors" />
                    </div>
                    <div className="mt-4">
                      <div className="text-sm font-semibold text-white tracking-tight">
                        XBuilds Launcher
                      </div>
                      <div className="text-xs text-white/45 truncate mt-0.5">
                        launcher.xbuilds.online
                      </div>
                    </div>
                  </a>

                  {/* Portfolio Portal V2 Wide Showcase (3 cols) */}
                  <a
                    href="https://ab-folio-portal-v2.vercel.app/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className={cn(
                      cardSurface,
                      "col-span-2 sm:col-span-3 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 group overflow-hidden"
                    )}
                  >
                    <div className="space-y-2.5 max-w-xs">
                      <PortfolioV2BrandIcon />
                      <div>
                        <h3 className="text-lg font-bold text-white tracking-tight">
                          Portfolio Portal V2
                        </h3>
                        <p className="text-xs text-white/55 leading-relaxed mt-1">
                          Interactive 3D web design showcase, spatial layouts &amp; flagship demos.
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 group-hover:text-white transition-colors">
                        <span>ab-folio-portal-v2.vercel.app</span>
                        <ArrowUpRight size={13} />
                      </div>
                    </div>

                    {/* Monochrome spatial preview cards */}
                    <div className="grid grid-cols-3 gap-2.5 sm:w-[300px] shrink-0">
                      {["3D Canvas", "WebGL", "UI Craft"].map((tag, idx) => (
                        <div
                          key={tag}
                          className={cn(
                            "h-24 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-2.5 flex flex-col justify-between transition-transform",
                            idx === 1
                              ? "-translate-y-1.5 group-hover:-translate-y-2.5"
                              : "group-hover:scale-[1.03]"
                          )}
                        >
                          <div className="w-3.5 h-3.5 rounded-full bg-white/15" />
                          <span className="text-[10px] font-mono text-white/65">
                            {tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </a>

                  {/* Selected Work / Projects (1x1) */}
                  <button
                    type="button"
                    onClick={() => setActiveTab("Projects")}
                    className={cn(
                      cardSurface,
                      "p-4 sm:p-5 flex flex-col justify-between text-left group cursor-pointer"
                    )}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0">
                        <FolderGit2 size={18} className="text-sky-400" />
                      </div>
                      <ArrowRight size={15} className="text-white/35 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="mt-4">
                      <div className="text-sm font-semibold text-white">See My Work</div>
                      <div className="text-xs text-white/45 mt-0.5">Projects &amp; Reels</div>
                    </div>
                  </button>

                  {/* My Apps / Infni-T Labz (1x1) */}
                  <button
                    type="button"
                    onClick={() => setActiveTab("Apps")}
                    className={cn(
                      cardSurface,
                      "p-4 sm:p-5 flex flex-col justify-between text-left group cursor-pointer"
                    )}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0">
                        <AppWindow size={18} className="text-purple-400" />
                      </div>
                      <ArrowRight size={15} className="text-white/35 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="mt-4">
                      <div className="text-sm font-semibold text-white">See My Apps</div>
                      <div className="text-xs text-white/45 mt-0.5">INFNI-T&apos; Labz</div>
                    </div>
                  </button>

                  {/* Flagships (1x1 on sm+, full 2 cols on mobile) */}
                  <button
                    type="button"
                    onClick={() => setActiveTab("Flagships")}
                    className={cn(
                      cardSurface,
                      "col-span-2 sm:col-span-1 p-4 sm:p-5 flex flex-col justify-between text-left group cursor-pointer"
                    )}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0">
                        <Rocket size={18} className="text-rose-400" />
                      </div>
                      <ArrowRight size={15} className="text-white/35 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="mt-4">
                      <div className="text-sm font-semibold text-white">Flagships</div>
                      <div className="text-xs text-white/45 mt-0.5">MurMur &amp; Tools</div>
                    </div>
                  </button>
                </div>
              </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
