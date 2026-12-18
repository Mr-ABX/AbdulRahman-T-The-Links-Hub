/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import {
  Home,
  AppWindow,
  Zap,
  BookOpen,
  Share2,
  Github,
  Twitter,
  Linkedin,
  ExternalLink,
  Mail,
  MapPin,
  Code,
  Layers,
  Cpu,
  Globe,
  Terminal,
  Coffee,
  Youtube,
  Facebook,
  MessageCircle,
  Bot,
  Smartphone,
  Send,
  ArrowRight,
  Book,
  Instagram,
  Star,
  Briefcase,
  Gamepad2,
  Layout,
  Rocket,
  Quote,
  CheckCircle2,
  Trophy,
  Newspaper,
  ArrowLeft,
  Search,
  Monitor,
  Palette,
  Code2,
  User,
  Video,
  Brain,
  Mic,
  Sparkles,
  Users,
  Activity,
  X,
  Download,
  LayoutGrid,
  List,
  Lock,
  Play,
  Settings,
  ShoppingBag,
  Link as LinkIcon,
  Store,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Lenis from "lenis";

import { ChatAssistant } from "./components/ChatAssistant";
import { CustomCursor } from "./components/CustomCursor";
import { SplashScreen } from "./components/SplashScreen";
import { Home as NewHome } from "./components/NewHome";
import { MainHeader } from "./components/MainHeader";
import { Vortex } from "./components/Vortex";
import { MedusaImage } from "./components/MedusaImage";

import { LinksPage } from "./components/pages/LinksPage";
import { LinkTreePage } from "./components/pages/LinkTreePage";
import { ProjectsPage } from "./components/pages/ProjectsPage";
import { AppsPage } from "./components/pages/AppsPage";
import { JournalPage } from "./components/pages/JournalPage";
import { AutomationPage } from "./components/pages/AutomationPage";
import { EbooksPage } from "./components/pages/EbooksPage";
import { StorePage } from "./components/pages/StorePage";
import { AcademyPage } from "./components/pages/AcademyPage";
import { MusicPage } from "./components/pages/MusicPage";
import { BlogPage } from "./components/pages/BlogPage";
import { FeedPage } from "./components/pages/FeedPage";
import { ToolspediaPage } from "./components/pages/ToolspediaPage";
import { FlagshipsPage } from "./components/pages/FlagshipsPage";
import { CaseStudiesPage } from "./components/pages/CaseStudiesPage";
import { AboutPage } from "./components/pages/AboutPage";
import { ReviewsPage } from "./components/pages/ReviewsPage";
import { ConnectPage } from "./components/pages/ConnectPage";
import { SuccessPage } from "./components/pages/SuccessPage";
import { ServicesPage } from "./components/pages/ServicesPage";
import { PromptsPage } from "./components/pages/PromptsPage";
import { CommunityPage } from "./components/pages/CommunityPage";
import { ResourcesPage } from "./components/pages/ResourcesPage";
import { PrivacyPage } from "./components/pages/PrivacyPage";
import { TermsPage } from "./components/pages/TermsPage";
import { SettingsPanel } from "./components/SettingsPanel";
import { VerticalHeader } from "./components/VerticalHeader";

import { MainFooter } from "./components/layout/MainFooter";
import { DuneShaderStyle, DuneInteractionMode } from "./components/layout/PixelDunes";

import { ASSET_LINKS } from "./constants/assets";

const myPfpFull = ASSET_LINKS.myPfpFull;
const bookCover = ASSET_LINKS.bookCover;
const logo1 = ASSET_LINKS.logo1Svg;
const logo2 = ASSET_LINKS.logo2Svg;
const myPfp = ASSET_LINKS.myPfp;

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { Category, ProjectCategory, RockLightColor, RockLightIntensity } from "./types";
import { tabs, socialTabs, projects, reviews, companies, skills, categoryDescriptions } from "./constants/data";
import { SkeletonCard, BentoCard } from "./components/shared/BentoCard";
import { LiveAutomationFeed } from "./components/shared/LiveAutomationFeed";
import { FeaturedCarousel } from "./components/shared/FeaturedCarousel";
import { ProjectModal } from "./components/shared/ProjectModal";
import { EbookModal } from "./components/shared/EbookModal";


export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const activeTab = useMemo<Category>(() => {
    const path = location.pathname;
    if (path.startsWith("/case-studies") || path.startsWith("/case-study") || path.startsWith("/casestudies")) return "CaseStudies";
    if (path.startsWith("/projects")) return "Projects";
    if (path.startsWith("/apps")) return "Apps";
    if (path.startsWith("/automation")) return "Automation";
    if (path.startsWith("/ebooks")) return "Ebooks";
    if (path.startsWith("/about")) return "About";
    if (path.startsWith("/reviews")) return "Reviews";
    if (path.startsWith("/connect")) return "Connect";
    if (path.startsWith("/success")) return "Success";
    if (path.startsWith("/store")) return "Store";
    if (path.startsWith("/vortex")) return "Vortex";
    if (path.startsWith("/services")) return "Services";
    if (path.startsWith("/link-tree") || path.startsWith("/linktree")) return "LinkTree";
    if (path.startsWith("/links")) return "Links";
    if (path.startsWith("/prompts")) return "Prompts";
    if (path.startsWith("/community")) return "Community";
    if (path.startsWith("/academy")) return "Academy";
    if (path.startsWith("/music")) return "Music";
    if (path.startsWith("/blog")) return "Blog";
    if (path.startsWith("/feed")) return "Feed";
    if (path.startsWith("/toolspedia")) return "Toolspedia";
    if (path.startsWith("/flagships")) return "Flagships";
    if (path.startsWith("/resources") || path.startsWith("/free-resources")) return "Resources";
    if (path.startsWith("/privacy")) return "Privacy";
    if (path.startsWith("/terms")) return "Terms";
    return "Home";
  }, [location.pathname]);

  const setActiveTab = (tab: Category) => {
    if (tab === "Home") navigate("/");
    else if (tab === "CaseStudies") navigate("/case-studies");
    else if (tab === "LinkTree") navigate("/link-tree");
    else navigate(`/${tab.toLowerCase()}`);
  };

  const [projectFilter, setProjectFilter] = useState<string[]>([]);
  const [activeProjectCategory, setActiveProjectCategory] =
    useState<ProjectCategory | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);
  const [selectedEbook, setSelectedEbook] = useState<any>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [initialChatMessage, setInitialChatMessage] = useState("");
  const [isInImmersiveMode, setIsInImmersiveMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [linkTreeView, setLinkTreeView] = useState<"linktree" | "bento">("linktree");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [hideCustomCursor, setHideCustomCursor] = useState(() => {
    const val = localStorage.getItem("abdulrahman_hideCursor_v3");
    if (val !== null) return val === "true";
    return false; // custom cursor ENABLED by default for new and existing users
  });
  const [enableSmoothScroll, setEnableSmoothScroll] = useState(
    () => localStorage.getItem("abdulrahman_smoothScroll") === "true",
  ); // false by default
  const [compactHomeView, setCompactHomeView] = useState(
    () => localStorage.getItem("abdulrahman_compactHome") === "true",
  );
  const [headerLayout, setHeaderLayout] = useState<"horizontal" | "vertical">(
    () => {
      const val = localStorage.getItem("abdulrahman_header_layout_v3");
      if (val !== null) return val === "vertical" ? "vertical" : "horizontal";
      return "horizontal"; // Top Notch Bar version as default
    }
  );
  const [activeHomeSection, setActiveHomeSection] = useState<
    "Learn" | "Explore" | "Work"
  >("Learn");
  const navRef = React.useRef<HTMLDivElement>(null);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(
    () => localStorage.getItem("abdulrahman_sidebar_collapsed") === "true"
  );

  const [footerDuneShader, setFooterDuneShader] = useState<DuneShaderStyle>(() => {
    const val = localStorage.getItem("abdulrahman_footer_dune_shader_v3");
    if (val === "pixel" || val === "halftone" || val === "dark") return val;
    return "halftone"; // Default: Halftone Dot Matrix
  });
  const [footerPixelMode, setFooterPixelMode] = useState<DuneInteractionMode>(() => {
    const val = localStorage.getItem("abdulrahman_footer_pixel_mode_v3");
    if (val === "full" || val === "hd" || val === "lens") {
      return val as DuneInteractionMode;
    }
    return "lens"; // Default: Soft Lens spotlight
  });
  const [footerPixelSize, setFooterPixelSize] = useState<number>(() => {
    const val = localStorage.getItem("abdulrahman_footer_pixel_size_v3");
    if (val) {
      const parsed = parseInt(val, 10);
      if (!isNaN(parsed) && [6, 8, 12, 16, 20].includes(parsed)) return parsed;
    }
    return 12; // Default: 12px
  });
  const [footerPixelGlitch, setFooterPixelGlitch] = useState<boolean>(() => {
    const val = localStorage.getItem("abdulrahman_footer_pixel_glitch_v3");
    if (val !== null) return val === "true";
    return false; // Default: glitch is off
  });
  const [footerPixelMonochrome, setFooterPixelMonochrome] = useState<boolean>(() => {
    const val = localStorage.getItem("abdulrahman_footer_pixel_mono_v3");
    if (val !== null) return val === "true";
    return false; // Default: dark monochrome is off
  });
  const [rocksLightEnabled, setRocksLightEnabled] = useState<boolean>(() => {
    const val = localStorage.getItem("abdulrahman_rocks_light_enabled_v1");
    if (val !== null) return val === "true";
    return true; // Default: Rock Monolith Light is ON
  });
  const [rocksLightColor, setRocksLightColor] = useState<RockLightColor>(() => {
    const val = localStorage.getItem("abdulrahman_rocks_light_color_v1");
    if (val === "purple" || val === "white") return val;
    return "purple"; // Default: Cosmic Purple
  });
  const [rocksLightIntensity, setRocksLightIntensity] = useState<RockLightIntensity>(() => {
    const val = localStorage.getItem("abdulrahman_rocks_light_intensity_v1");
    if (val === "subtle" || val === "balanced" || val === "vibrant") return val;
    return "balanced"; // Default: Clean, balanced glow
  });

  useEffect(() => {
    localStorage.setItem("abdulrahman_hideCursor_v3", hideCustomCursor.toString());
    localStorage.setItem(
      "abdulrahman_smoothScroll",
      enableSmoothScroll.toString(),
    );
    localStorage.setItem("abdulrahman_compactHome", compactHomeView.toString());
    localStorage.setItem("abdulrahman_header_layout_v3", headerLayout);
    localStorage.setItem("abdulrahman_sidebar_collapsed", isSidebarCollapsed.toString());
    localStorage.setItem("abdulrahman_footer_dune_shader_v3", footerDuneShader);
    localStorage.setItem("abdulrahman_footer_pixel_mode_v3", footerPixelMode);
    localStorage.setItem("abdulrahman_footer_pixel_size_v3", footerPixelSize.toString());
    localStorage.setItem("abdulrahman_footer_pixel_glitch_v3", footerPixelGlitch.toString());
    localStorage.setItem("abdulrahman_footer_pixel_mono_v3", footerPixelMonochrome.toString());
    localStorage.setItem("abdulrahman_rocks_light_enabled_v1", rocksLightEnabled.toString());
    localStorage.setItem("abdulrahman_rocks_light_color_v1", rocksLightColor);
    localStorage.setItem("abdulrahman_rocks_light_intensity_v1", rocksLightIntensity);
  }, [
    hideCustomCursor,
    enableSmoothScroll,
    compactHomeView,
    headerLayout,
    isSidebarCollapsed,
    footerDuneShader,
    footerPixelMode,
    footerPixelSize,
    footerPixelGlitch,
    footerPixelMonochrome,
    rocksLightEnabled,
    rocksLightColor,
    rocksLightIntensity,
  ]);

  const slugify = (text: string) => {
    return text
      .toString()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-")
      .replace(/^-+/, "")
      .replace(/-+$/, "");
  };

  useEffect(() => {
    const path = location.pathname;
    const segments = path.split("/").filter(Boolean);

    if (segments.length >= 2) {
      const category = segments[0];
      const slug = segments[1];

      if (category === "projects" || category === "apps") {
        const project = projects.find((p) => slugify(p.name) === slug);
        if (project) {
          setSelectedProject(project);
        } else {
          setSelectedProject(null);
        }
      } else if (category === "ebooks") {
        if (
          slug === "31-ways-to-ruin-your-life-v1" ||
          slug === "31-ways-to-ruin-your-life" ||
          slug === "31-ways"
        ) {
          setSelectedEbook({
            title: "31 Ways to Ruin Your Life",
            desc: "A super professional guide to self-sabotage. Learn what NOT to do to succeed.",
            image: bookCover,
            polarLink:
              "https://buy.polar.sh/polar_cl_w7kAdvkAHugeoJVUiB7Fmj8rNJsucriPLLpuJ3mXMML",
          });
        } else {
          setSelectedEbook(null);
        }
      }
    } else {
      // Clear modals if navigating back to root category
      setSelectedProject(null);
      setSelectedEbook(null);
    }
  }, [location.pathname]);

  const openProjectModal = (project: (typeof projects)[0]) => {
    let category = activeTab.toLowerCase();
    if (category !== "projects" && category !== "apps") {
      category = project.mainCategory.includes("App") ? "apps" : "projects";
    }
    navigate(`/${category}/${slugify(project.name)}`);
  };

  const closeProjectModal = () => {
    let category = activeTab.toLowerCase();
    if (category !== "projects" && category !== "apps") {
      category = "projects";
    }
    navigate(`/${category}`);
  };

  const openEbookModal = () => {
    navigate(`/ebooks/31-ways-to-ruin-your-life-v1`);
  };

  const closeEbookModal = () => {
    navigate(`/ebooks`);
  };

  useEffect(() => {
    if (!enableSmoothScroll) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [enableSmoothScroll]);

  useEffect(() => {
    if (!hideCustomCursor) {
      document.body.classList.add("hide-native-cursor");
    } else {
      document.body.classList.remove("hide-native-cursor");
    }

    return () => {
      document.body.classList.remove("hide-native-cursor");
    };
  }, [hideCustomCursor]);

  useEffect(() => {
    if (activeTab === "Success") {
      const fireConfetti = () => {
        const defaults = {
          spread: 70,
          ticks: 150,
          gravity: 0.8,
          decay: 0.94,
          startVelocity: 50,
          colors: ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"],
          zIndex: 100,
        };

        // Left cannon
        confetti({
          ...defaults,
          particleCount: 80,
          angle: 60,
          origin: { x: 0, y: 1 },
        });

        // Right cannon
        confetti({
          ...defaults,
          particleCount: 80,
          angle: 120,
          origin: { x: 1, y: 1 },
        });
      };

      // Fire once immediately
      fireConfetti();

      // Fire again after a short delay for a richer but still minimal effect
      const timeout = setTimeout(fireConfetti, 400);

      return () => clearTimeout(timeout);
    }
  }, [activeTab]);

  const openChatWithSearch = (query: string) => {
    setInitialChatMessage(query);
    setIsChatOpen(true);
  };

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const pageTitles: Record<Category, string> = {
      Home: "Abdulrahman Toor — SaaS Builder & AI Automation Architect",
      LinkTree: "Link Tree | Abdulrahman Toor",
      Links: "Links & Updates | Abdulrahman Toor",
      Projects: "Selected Work & Projects | Abdulrahman Toor",
      Apps: "INFNI-T' Labz & AI Apps | Abdulrahman Toor",
      Flagships: "Flagships | Abdulrahman Toor",
      CaseStudies: "Case Studies | Abdulrahman Toor",
      Services: "Services & Roadmaps | Abdulrahman Toor",
      Automation: "AI Automation & n8n Workflows | Abdulrahman Toor",
      Blog: "Blog & Newsletter | Abdulrahman Toor",
      Resources: "Free Resources | Abdulrahman Toor",
      Connect: "Connect & Book a Call | Abdulrahman Toor",
      About: "About Abdulrahman Toor | INFNI-T",
      Reviews: "Client Reviews | Abdulrahman Toor",
      Store: "Store | Abdulrahman Toor",
      Prompts: "AI Prompts Library | Abdulrahman Toor",
      Academy: "Academy | Abdulrahman Toor",
      Journal: "Journal | Abdulrahman Toor",
      Music: "AI Music | Abdulrahman Toor",
      Feed: "Release Feed | Abdulrahman Toor",
      Toolspedia: "Tools Pedia | Abdulrahman Toor",
      Ebooks: "Ebooks | Abdulrahman Toor",
      Community: "Community | Abdulrahman Toor",
      Vortex: "Vortex Interactive | Abdulrahman Toor",
      Success: "Success | Abdulrahman Toor",
      Content: "Content | Abdulrahman Toor",
      Privacy: "Privacy Policy | Abdulrahman Toor",
      Terms: "Terms & Conditions | Abdulrahman Toor",
    };

    document.title = pageTitles[activeTab] || "Abdulrahman Toor — Portfolio";
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute(
        "href",
        `https://abdulrahman-t.web.app${location.pathname === "/" ? "/" : location.pathname}`
      );
    }
  }, [activeTab, location.pathname]);

  React.useEffect(() => {
    if (activeTab !== "Apps") {
      setIsInImmersiveMode(false);
    }
  }, [activeTab]);

  React.useEffect(() => {
    if (activeTab === "Projects" || activeTab === "Apps") {
      setIsLoading(true);
      const timer = setTimeout(() => setIsLoading(false), 300);
      return () => clearTimeout(timer);
    }
  }, [activeTab, activeProjectCategory, projectFilter, searchQuery]);

  React.useEffect(() => {
    const activeBtn = navRef.current?.querySelector('[data-active="true"]');
    if (activeBtn) {
      activeBtn.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeTab]);

  React.useEffect(() => {
    setActiveProjectCategory(null);
    setProjectFilter([]);
    setSearchQuery("");
  }, [activeTab]);

  const filteredProjects = useMemo(() => {
    let base = projects;

    if (activeTab === "Projects") {
      base = base.filter(
        (p) =>
          p.mainCategory === "Web Development Projects" ||
          p.mainCategory === "Video & Motion Graphics" ||
          p.mainCategory === "Graphics & Marketing",
      );
    } else if (activeTab === "Apps") {
      base = base.filter(
        (p) =>
          p.mainCategory === "Pro Business Suite" ||
          p.mainCategory === "AI Solutions" ||
          p.mainCategory === "Apps & Dev" ||
          p.mainCategory === "Interactive Experiences" ||
          p.mainCategory === "My Personal Apps",
      );
    }

    if (activeProjectCategory) {
      base = base.filter(
        (p) =>
          p.mainCategory === activeProjectCategory ||
          (p as any).categories?.includes(activeProjectCategory),
      );
    }

    if (projectFilter.length > 0) {
      base = base.filter((p) => projectFilter.every((f) => p.tags.includes(f)));
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      base = base.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.desc.toLowerCase().includes(query) ||
          p.tags.some((tag) => tag.toLowerCase().includes(query)),
      );
    }

    return base;
  }, [activeTab, activeProjectCategory, projectFilter, searchQuery]);

  const renderContent = () => {
    switch (activeTab) {
      case "Home":
        return (
          <NewHome
            projects={projects}
            setActiveTab={setActiveTab}
            rocksLightEnabled={rocksLightEnabled}
            rocksLightColor={rocksLightColor}
            rocksLightIntensity={rocksLightIntensity}
          />
        );
      case "LinkTree":
        return (
          <LinkTreePage
            setActiveTab={setActiveTab}
            viewMode={linkTreeView}
            setViewMode={setLinkTreeView}
          />
        );
      case "Links":
        return (
          <LinksPage
            setActiveTab={setActiveTab}
            openProjectModal={openProjectModal}
            openChatWithSearch={openChatWithSearch}
            compactHomeView={compactHomeView}
            activeHomeSection={activeHomeSection}
            setActiveHomeSection={setActiveHomeSection}
          />
        );
      case "Projects":
        return (
          <ProjectsPage
            activeProjectCategory={activeProjectCategory}
            setActiveProjectCategory={setActiveProjectCategory}
            projectFilter={projectFilter}
            setProjectFilter={setProjectFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            viewMode={viewMode}
            setViewMode={setViewMode}
            isInImmersiveMode={isInImmersiveMode}
            setIsInImmersiveMode={setIsInImmersiveMode}
            setSelectedProject={setSelectedProject}
            isLoading={isLoading}
            filteredProjects={filteredProjects}
            openProjectModal={openProjectModal}
          />
        );
      case "Apps":
        return (
          <AppsPage
            activeProjectCategory={activeProjectCategory}
            setActiveProjectCategory={setActiveProjectCategory}
            projectFilter={projectFilter}
            setProjectFilter={setProjectFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            viewMode={viewMode}
            setViewMode={setViewMode}
            isInImmersiveMode={isInImmersiveMode}
            setIsInImmersiveMode={setIsInImmersiveMode}
            setSelectedProject={setSelectedProject}
            isLoading={isLoading}
            filteredProjects={filteredProjects}
            openProjectModal={openProjectModal}
          />
        );
      case "Journal":
        return <JournalPage />;

      case "Automation":
        return <AutomationPage />;
      case "Ebooks":
        return <EbooksPage openEbookModal={openEbookModal} />;
      case "Store":
        return <StorePage />;
      case "Academy":
        return <AcademyPage />;
      case "Music":
        return <MusicPage />;
      case "Blog":
        return <BlogPage />;
      case "Feed":
        return <FeedPage />;
      case "Toolspedia":
        return <ToolspediaPage />;
      case "Flagships":
        return <FlagshipsPage />;
      case "CaseStudies":
        return <CaseStudiesPage />;
      case "About":
        return <AboutPage />;
      case "Reviews":
        return <ReviewsPage setActiveTab={setActiveTab} />;
      case "Connect":
        return <ConnectPage />;
      case "Success":
        return <SuccessPage setActiveTab={setActiveTab} />;
      case "Vortex":
        return <Vortex />;
      case "Services":
        return <ServicesPage />;
      case "Prompts":
        return <PromptsPage />;
      case "Community":
        return <CommunityPage />;
      case "Resources":
        return <ResourcesPage setActiveTab={setActiveTab} />;
      case "Privacy":
        return <PrivacyPage setActiveTab={setActiveTab} />;
      case "Terms":
        return <TermsPage setActiveTab={setActiveTab} />;
    }
  };

  const isVerticalNav = headerLayout === "vertical" && !isInImmersiveMode && activeTab !== "Links" && activeTab !== "LinkTree" && activeTab !== "Vortex";

  return (
    <div
      className={cn(
        "min-h-screen mesh-gradient flex flex-col items-center selection:bg-indigo-500/30 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] w-full overflow-x-hidden p-0 relative",
        isVerticalNav
          ? isSidebarCollapsed ? "pl-0 md:pl-16" : "pl-0 md:pl-64"
          : "pl-0",
      )}
    >
      <SplashScreen />
      {!hideCustomCursor && <CustomCursor />}
      {/* Headers / Navigation */}

      {/* 1. Main Minimal Floating Header for normal pages */}
      {!isInImmersiveMode &&
        activeTab !== "Links" &&
        activeTab !== "LinkTree" &&
        activeTab !== "Vortex" && (
          <>
            {headerLayout === "horizontal" ? (
              <MainHeader
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                setIsSettingsOpen={setIsSettingsOpen}
                tabs={tabs}
              />
            ) : (
              <>
                {/* Mobile: Horizontal Header */}
                <div className="block md:hidden w-full">
                  <MainHeader
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    setIsSettingsOpen={setIsSettingsOpen}
                    tabs={tabs}
                  />
                </div>
                {/* Desktop: Vertical Header Sidebar */}
                <div className="hidden md:block">
                  <VerticalHeader
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    setIsSettingsOpen={setIsSettingsOpen}
                    tabs={tabs}
                    isCollapsed={isSidebarCollapsed}
                    setIsCollapsed={setIsSidebarCollapsed}
                  />
                </div>
              </>
            )}
          </>
        )}

      {/* 2. Links Page Header (Original Glass Pill style but with social icons) */}
      {!isInImmersiveMode && activeTab === "Links" && (
        <header className="w-full mb-12 sticky top-6 md:top-8 z-50 px-4 flex justify-center">
          <nav className="glass rounded-full p-1.5 flex items-center gap-1 overflow-x-auto no-scrollbar shadow-2xl border border-white/10 max-w-full backdrop-blur-2xl">
            <div className="relative w-10 h-10 md:w-12 md:h-12 ml-1 mr-2 flex-shrink-0 flex items-center justify-center rounded-full bg-white/5 border border-white/10">
              <img
                src={logo1}
                alt="Logo"
                className="absolute inset-0 w-full h-full p-2 md:p-2.5 object-contain"
              />
            </div>

            <div className="w-px h-8 bg-white/10 mx-1 flex-shrink-0" />

            {socialTabs.map((tab) => (
              <a
                key={tab.name}
                href={tab.url}
                target="_blank"
                rel="noreferrer"
                className="relative rounded-full text-[11px] md:text-sm font-semibold transition-all duration-300 flex items-center justify-center whitespace-nowrap outline-none group px-3 py-2.5 md:px-4 md:py-3 text-white/30 hover:text-white/80 hover:bg-white/5 hover:px-5 hover:md:px-6"
              >
                <span className="relative z-10 transition-transform duration-300 scale-100 group-hover:scale-110 group-hover:mr-2 flex items-center gap-2">
                  {tab.icon}
                </span>
                <span className="relative z-10 transition-all duration-300 overflow-hidden max-w-0 opacity-0 group-hover:max-w-[100px] group-hover:opacity-100">
                  {tab.name}
                </span>
              </a>
            ))}

            <div className="w-px h-8 bg-white/10 mx-1 flex-shrink-0" />

            <button
              onClick={() => setActiveTab("Home")}
              className="relative rounded-full text-[11px] md:text-sm font-semibold transition-all duration-300 flex items-center justify-center group px-3 py-2.5 md:px-4 md:py-3 text-white/30 hover:text-white/80 hover:bg-white/5"
              title="Home"
            >
              <Home size={18} />
            </button>
          </nav>
        </header>
      )}

      {/* 2b. Link Tree Page Header (Matching Glass Pill style with View Filters & Get Quote) */}
      {!isInImmersiveMode && activeTab === "LinkTree" && (
        <header className="w-full mb-8 md:mb-10 sticky top-6 md:top-8 z-50 px-4 flex justify-center">
          <nav className="glass rounded-full p-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar shadow-2xl border border-white/10 max-w-full backdrop-blur-2xl">
            {/* Left: Logo */}
            <button
              onClick={() => setActiveTab("Home")}
              className="relative w-10 h-10 md:w-11 md:h-11 ml-0.5 flex-shrink-0 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
              title="Abdulrahman-T Home"
            >
              <img
                src={logo1}
                alt="Logo"
                className="w-full h-full p-2 md:p-2.5 object-contain"
              />
            </button>

            <div className="w-px h-7 bg-white/10 mx-0.5 flex-shrink-0" />

            {/* Center: View Filter Buttons + Get Quote Button */}
            <div className="flex items-center gap-1" role="tablist" aria-label="Link Tree view switcher">
              <button
                id="header-filter-linktree"
                role="tab"
                aria-selected={linkTreeView === "linktree"}
                onClick={() => setLinkTreeView("linktree")}
                className={cn(
                  "rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-2 cursor-pointer",
                  linkTreeView === "linktree"
                    ? "bg-white/15 text-white border border-white/15 shadow-sm"
                    : "text-white/55 hover:text-white hover:bg-white/5 border border-transparent",
                )}
              >
                <List size={14} strokeWidth={1.8} />
                <span>Link Tree</span>
              </button>

              <button
                id="header-filter-bento"
                role="tab"
                aria-selected={linkTreeView === "bento"}
                onClick={() => setLinkTreeView("bento")}
                className={cn(
                  "rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-2 cursor-pointer",
                  linkTreeView === "bento"
                    ? "bg-white/15 text-white border border-white/15 shadow-sm"
                    : "text-white/55 hover:text-white hover:bg-white/5 border border-transparent",
                )}
              >
                <LayoutGrid size={14} strokeWidth={1.8} />
                <span>Bento</span>
              </button>

              <button
                id="header-linktree-get-quote"
                onClick={() => setActiveTab("Connect")}
                className="ml-1 rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-1 whitespace-nowrap shrink-0 px-3.5 py-2 bg-white text-black hover:bg-neutral-100 shadow-md hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                <span>Get Quote</span>
                <ArrowRight size={13} strokeWidth={2.2} className="-rotate-45" />
              </button>
            </div>

            <div className="w-px h-7 bg-white/10 mx-0.5 flex-shrink-0" />

            {/* Right: Home Icon */}
            <button
              onClick={() => setActiveTab("Home")}
              className="relative rounded-full text-xs font-semibold transition-all duration-200 flex items-center justify-center px-3 py-2.5 md:px-3.5 md:py-2.5 text-white/50 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
              title="Home"
            >
              <Home size={18} />
            </button>
          </nav>
        </header>
      )}

      {/* 3. Vortex Header: floating "Go Back" button */}
      {activeTab === "Vortex" && (
        <div className="fixed top-6 left-6 z-50">
          <button
            onClick={() => setActiveTab("Home")}
            className="px-5 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white/60 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all font-bold tracking-widest text-xs uppercase flex items-center gap-3 shadow-2xl"
          >
            <ArrowLeft size={16} />{" "}
            <span className="hidden md:inline">Go Back</span>
          </button>
        </div>
      )}

      {/* Main Content */}
      <main
        className={cn(
          "w-full flex-1 transition-all duration-500 relative z-10",
          headerLayout === "vertical" && !isInImmersiveMode && activeTab !== "Links" && activeTab !== "LinkTree" && activeTab !== "Vortex" && activeTab === "Home"
            ? "mt-16 md:mt-0"
            : "",
          isInImmersiveMode || activeTab === "Home" || activeTab === "Vortex"
            ? "max-w-full"
            : activeTab === "LinkTree"
            ? "max-w-[1380px] mx-auto pt-4 md:pt-6 pb-16 px-4 sm:px-6 lg:px-8"
            : "max-w-[1380px] mx-auto pt-24 md:pt-32 pb-12 px-4 sm:px-6 lg:px-8",
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Chat Assistant */}
      <ChatAssistant
        isOpen={isChatOpen}
        setIsOpen={setIsChatOpen}
        initialMessage={initialChatMessage}
        setInitialMessage={setInitialChatMessage}
      />

      <ProjectModal
        selectedProject={selectedProject}
        closeProjectModal={closeProjectModal}
        onNavigateCaseStudy={() => {
          closeProjectModal();
          setActiveTab("CaseStudies");
        }}
      />
      <EbookModal selectedEbook={selectedEbook} closeEbookModal={closeEbookModal} />
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        hideCustomCursor={hideCustomCursor}
        setHideCustomCursor={setHideCustomCursor}
        enableSmoothScroll={enableSmoothScroll}
        setEnableSmoothScroll={setEnableSmoothScroll}
        compactHomeView={compactHomeView}
        setCompactHomeView={setCompactHomeView}
        headerLayout={headerLayout}
        setHeaderLayout={setHeaderLayout}
        rocksLightEnabled={rocksLightEnabled}
        setRocksLightEnabled={setRocksLightEnabled}
        rocksLightColor={rocksLightColor}
        setRocksLightColor={setRocksLightColor}
        rocksLightIntensity={rocksLightIntensity}
        setRocksLightIntensity={setRocksLightIntensity}
        footerDuneShader={footerDuneShader}
        setFooterDuneShader={setFooterDuneShader}
        footerPixelMode={footerPixelMode}
        setFooterPixelMode={setFooterPixelMode}
        footerPixelSize={footerPixelSize}
        setFooterPixelSize={setFooterPixelSize}
        footerPixelGlitch={footerPixelGlitch}
        setFooterPixelGlitch={setFooterPixelGlitch}
        footerPixelMonochrome={footerPixelMonochrome}
        setFooterPixelMonochrome={setFooterPixelMonochrome}
      />
      
      <MainFooter
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isInImmersiveMode={isInImmersiveMode}
        footerDuneShader={footerDuneShader}
        footerPixelMode={footerPixelMode}
        footerPixelSize={footerPixelSize}
        footerPixelGlitch={footerPixelGlitch}
        footerPixelMonochrome={footerPixelMonochrome}
      />
    </div>
  );
}
