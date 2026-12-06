"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import {
  ArrowUpRight,
  Check,
  MapPin,
  Scissors,
  ShoppingBag,
  X,
} from "lucide-react";
import ScrollCanvas from "@/components/ScrollCanvas";

type NavKey =
  | "entrance"
  | "collection"
  | "essentials"
  | "craftsmanship"
  | "experience";
type ModalMode = "appointment" | "contact" | "store";

interface NavLinkItem {
  key: NavKey;
  label: string;
}

interface CategoryItem {
  title: string;
  subtitle: string;
  detail: string;
}

const NAV_ITEMS: NavLinkItem[] = [
  { key: "entrance", label: "The Entrance" },
  { key: "collection", label: "The Collection" },
  { key: "essentials", label: "The Essentials" },
  { key: "craftsmanship", label: "Craftsmanship" },
  { key: "experience", label: "Your Experience" },
];

const COLLECTION_CATEGORIES: CategoryItem[] = [
  {
    title: "Classic Suits",
    subtitle: "Timeless structure & drape",
    detail:
      "Full-canvas two- and three-piece silhouettes tailored with natural shoulders and enduring proportions.",
  },
  {
    title: "Modern Fit Suits",
    subtitle: "Clean lines, effortless poise",
    detail:
      "Slightly tapered waist and contemporary lapel geometry balanced for all-day movement.",
  },
  {
    title: "Business Attire",
    subtitle: "Composure from morning to evening",
    detail:
      "Breathable worsted wools and crease-resistant weaves engineered for travel and boardroom presence.",
  },
  {
    title: "Formal Wear",
    subtitle: "Evening & black-tie distinction",
    detail:
      "Midnight barathea tuxedos, silk grosgrain facings, and sharp evening tailoring for milestone occasions.",
  },
];

const ESSENTIALS_CATEGORIES: CategoryItem[] = [
  {
    title: "Leather Bags",
    subtitle: "Full-grain Italian calfskin",
    detail:
      "Structured briefcases, weekender holdalls, and slim folios crafted with hand-finished edges.",
  },
  {
    title: "Premium Shirts",
    subtitle: "Two-ply Egyptian cotton",
    detail:
      "Crisp poplin, twill, and Oxford weaves with mother-of-pearl buttons and tailored collar spreads.",
  },
  {
    title: "Ties & Pocket Squares",
    subtitle: "Woven Como silk & linen",
    detail:
      "Seven-fold jacquard ties and hand-rolled pocket squares designed to anchor every jacket.",
  },
  {
    title: "Belts & Accessories",
    subtitle: "Refined finishing hardware",
    detail:
      "Reversible calfskin belts, sterling cufflinks, and understated leather small goods.",
  },
];

const CRAFTSMANSHIP_HIGHLIGHTS = [
  {
    num: "01.",
    title: "Premium Fabric Selection",
    description:
      "Sourced from heritage mills, pairing fine wool, cashmere, and breathable natural fibers for lasting drape.",
  },
  {
    num: "02.",
    title: "Fine Tailoring Details",
    description:
      "Hand-finished pick stitching, working surgeon cuffs, and balanced canvas construction built to hold shape.",
  },
  {
    num: "03.",
    title: "Personalized Fitting",
    description:
      "Individual measurement sessions and precise in-house alterations tailored to your posture and movement.",
  },
];

export default function Home() {
  const [activeNav, setActiveNav] = useState<NavKey>("entrance");
  const [selectedCollection, setSelectedCollection] =
    useState<string>("Classic Suits");
  const [selectedEssential, setSelectedEssential] =
    useState<string>("Leather Bags");
  const [selectedCraft, setSelectedCraft] = useState<string>("01.");

  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>("appointment");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [preference, setPreference] = useState("Classic Suits");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id as NavKey);
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0.05 },
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.key);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (key: NavKey) => {
    setActiveNav(key);
    setMenuOpen(false);
    const el = document.getElementById(key);
    if (el) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const openModal = (mode: ModalMode, initialPreference?: string) => {
    setModalMode(mode);
    if (initialPreference) {
      setPreference(initialPreference);
    }
    setSubmitted(false);
    setFormError("");
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setFormError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }
    setFormError("");
    setSubmitted(true);
  };

  const resetModal = () => {
    setModalOpen(false);
    setSubmitted(false);
    setFormError("");
    setFullName("");
    setEmail("");
    setNotes("");
  };

  return (
    <div className="relative w-full text-white selection:bg-white selection:text-black">
      <ScrollCanvas />

      <div className="relative w-full" style={{ zIndex: 10 }}>
        {/* SECTION 1 – THE ENTRANCE */}
        <section
          id="entrance"
          className="relative w-full min-h-screen text-white flex flex-col justify-between px-5 sm:px-8 lg:px-10 pt-5 pb-8 overflow-hidden"
        >
          {/* Top Navigation Bar */}
          <header className="relative z-20 grid grid-cols-2 md:grid-cols-3 items-center w-full">
            <div className="justify-self-start">
              <a
                href="#entrance"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("entrance");
                }}
                className="text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                ATELIER
              </a>
            </div>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center justify-center justify-self-center gap-1.5"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => scrollToSection(item.key)}
                    className={`rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isActive
                        ? "bg-white text-black"
                        : "bg-white/[0.12] backdrop-blur-md border border-white/[0.12] text-white hover:bg-white/[0.20]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="justify-self-end flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="rounded-full bg-white/[0.12] backdrop-blur-md border border-white/[0.12] hover:bg-white/[0.20] px-4 py-1.5 text-[13.5px] font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Open menu
              </button>
            </div>
          </header>

          {/* Hero Block */}
          <main className="relative z-10 flex flex-col items-center text-center px-2 mt-12 sm:mt-16">
            <h1 className="max-w-4xl text-[38px] sm:text-[46px] md:text-[54px] font-medium tracking-[-0.03em] leading-[1.08] text-white [text-wrap:balance]">
              Elegance Begins Here.
            </h1>

            <p className="mt-3 max-w-xl text-[14px] sm:text-[15px] font-normal leading-[1.45] tracking-[-0.01em] text-white">
              Discover a world where timeless elegance meets modern
              sophistication. Explore our carefully curated collection of
              premium menswear.
            </p>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => scrollToSection("collection")}
                className="group inline-flex items-center gap-3 rounded-full bg-white pl-5 pr-1.5 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-black hover:bg-white/95 active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span className="whitespace-nowrap">
                  Explore The Collection
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0066FF] text-white transition-transform duration-150 group-hover:scale-105 shrink-0">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                </span>
              </button>
            </div>
          </main>

          {/* Bottom Two Cards */}
          <div
            aria-label="Featured menswear categories"
            className="relative z-10 mt-10 sm:mt-12 flex flex-col md:flex-row md:items-stretch md:justify-between gap-4 w-full"
          >
            {/* CARD 01 – SUITS */}
            <article className="w-full md:w-[320px] rounded-[18px] bg-white/[0.08] backdrop-blur-md border border-white/[0.15] p-5 text-left flex flex-col justify-between">
              <div>
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-[9px] bg-white">
                  <Scissors className="h-4.5 w-4.5 text-[#0066FF] stroke-[2.25]" />
                </div>
                <p className="text-[11px] font-medium tracking-[0.08em] text-white/80 mb-1">
                  THE ART OF TAILORING
                </p>
                <h2 className="text-[18px] font-medium tracking-[-0.02em] text-white mb-1.5">
                  The Perfect Fit.
                </h2>
                <p className="text-[13px] font-normal leading-[1.45] text-white">
                  Discover exceptional suits crafted for timeless elegance and
                  confidence.
                </p>
              </div>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCollection("Classic Suits");
                    scrollToSection("collection");
                  }}
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.06em] text-white hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <span>EXPLORE SUITS</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>

            {/* CARD 02 – ACCESSORIES */}
            <article className="w-full md:w-[320px] rounded-[18px] bg-white/[0.08] backdrop-blur-md border border-white/[0.15] p-5 text-left flex flex-col justify-between">
              <div>
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-[9px] bg-white">
                  <ShoppingBag className="h-4.5 w-4.5 text-[#0066FF] stroke-[2.25]" />
                </div>
                <p className="text-[11px] font-medium tracking-[0.08em] text-white/80 mb-1">
                  THE FINISHING TOUCH
                </p>
                <h2 className="text-[18px] font-medium tracking-[-0.02em] text-white mb-1.5">
                  Beyond the Suit.
                </h2>
                <p className="text-[13px] font-normal leading-[1.45] text-white">
                  Elevate your style with refined accessories and carefully
                  selected essentials.
                </p>
              </div>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEssential("Leather Bags");
                    scrollToSection("essentials");
                  }}
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.06em] text-white hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <span>DISCOVER ACCESSORIES</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 2 – THE COLLECTION */}
        <section
          id="collection"
          className="w-full min-h-screen flex items-center text-white border-t border-white/[0.12] px-5 sm:px-8 lg:px-10 py-24 md:py-32"
        >
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="max-w-2xl">
                <p className="text-[13px] font-medium text-white/75 mb-3">
                  02 · The Collection
                </p>
                <h2 className="text-[34px] sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.1] text-white [text-wrap:balance]">
                  Designed to Make an Impression.
                </h2>
                <p className="mt-4 text-[15px] font-normal leading-[1.55] text-white">
                  Discover refined tailoring, timeless silhouettes, and
                  carefully selected styles designed for every important
                  occasion.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => openModal("appointment", selectedCollection)}
                  className="group inline-flex items-center gap-3 rounded-full bg-white pl-5 pr-1.5 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-black hover:bg-white/95 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                >
                  <span className="whitespace-nowrap">
                    Discover Our Collection
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0066FF] text-white transition-transform duration-150 group-hover:scale-105 shrink-0">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COLLECTION_CATEGORIES.map((category) => {
                const isSelected = selectedCollection === category.title;
                return (
                  <button
                    key={category.title}
                    type="button"
                    onClick={() => setSelectedCollection(category.title)}
                    className={`rounded-[18px] p-6 text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between min-h-[210px] ${
                      isSelected
                        ? "bg-white/[0.14] backdrop-blur-md border border-white/40"
                        : "bg-white/[0.06] backdrop-blur-md border border-white/[0.12] hover:bg-white/[0.10]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[12px] font-normal text-white/75">
                          {category.subtitle}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-white shrink-0" />
                      </div>
                      <h3 className="text-[20px] font-medium tracking-[-0.02em] text-white mb-2">
                        {category.title}
                      </h3>
                      <p className="text-[13.5px] font-normal leading-[1.5] text-white/90">
                        {category.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3 – THE ESSENTIALS */}
        <section
          id="essentials"
          className="w-full min-h-screen flex items-center text-white border-t border-white/[0.12] px-5 sm:px-8 lg:px-10 py-24 md:py-32"
        >
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="max-w-2xl">
                <p className="text-[13px] font-medium text-white/75 mb-3">
                  03 · The Essentials
                </p>
                <h2 className="text-[34px] sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.1] text-white [text-wrap:balance]">
                  The Details Define You.
                </h2>
                <p className="mt-4 text-[15px] font-normal leading-[1.55] text-white">
                  Complete your look with carefully selected accessories and
                  essential pieces that bring sophistication to every outfit.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => openModal("appointment", selectedEssential)}
                  className="group inline-flex items-center gap-3 rounded-full bg-white pl-5 pr-1.5 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-black hover:bg-white/95 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                >
                  <span className="whitespace-nowrap">Explore Accessories</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0066FF] text-white transition-transform duration-150 group-hover:scale-105 shrink-0">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ESSENTIALS_CATEGORIES.map((item) => {
                const isSelected = selectedEssential === item.title;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setSelectedEssential(item.title)}
                    className={`rounded-[18px] p-6 text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between min-h-[210px] ${
                      isSelected
                        ? "bg-white/[0.14] backdrop-blur-md border border-white/40"
                        : "bg-white/[0.06] backdrop-blur-md border border-white/[0.12] hover:bg-white/[0.10]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[12px] font-normal text-white/75">
                          {item.subtitle}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-white shrink-0" />
                      </div>
                      <h3 className="text-[20px] font-medium tracking-[-0.02em] text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[13.5px] font-normal leading-[1.5] text-white/90">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4 – THE CRAFTSMANSHIP */}
        <section
          id="craftsmanship"
          className="w-full min-h-screen flex items-center text-white border-t border-white/[0.12] px-5 sm:px-8 lg:px-10 py-24 md:py-32"
        >
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="max-w-2xl">
                <p className="text-[13px] font-medium text-white/75 mb-3">
                  04 · The Craftsmanship
                </p>
                <h2 className="text-[34px] sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.1] text-white [text-wrap:balance]">
                  Excellence Is in Every Stitch.
                </h2>
                <p className="mt-4 text-[15px] font-normal leading-[1.55] text-white">
                  True elegance lives in the details. From the texture of
                  carefully selected fabrics to the precision of fine tailoring,
                  every detail contributes to a distinctive experience.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    openModal("appointment", "Personalized Fitting")
                  }
                  className="group inline-flex items-center gap-3 rounded-full bg-white pl-5 pr-1.5 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-black hover:bg-white/95 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                >
                  <span className="whitespace-nowrap">Discover Our Craft</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0066FF] text-white transition-transform duration-150 group-hover:scale-105 shrink-0">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CRAFTSMANSHIP_HIGHLIGHTS.map((highlight) => {
                const isSelected = selectedCraft === highlight.num;
                return (
                  <button
                    key={highlight.num}
                    type="button"
                    onClick={() => setSelectedCraft(highlight.num)}
                    className={`rounded-[18px] p-6 text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between min-h-[200px] ${
                      isSelected
                        ? "bg-white/[0.14] backdrop-blur-md border border-white/40"
                        : "bg-white/[0.06] backdrop-blur-md border border-white/[0.12] hover:bg-white/[0.10]"
                    }`}
                  >
                    <div>
                      <span className="block text-[14px] font-medium text-white/75 mb-4 tabular-nums">
                        {highlight.num}
                      </span>
                      <h3 className="text-[20px] font-medium tracking-[-0.02em] text-white mb-2">
                        {highlight.title}
                      </h3>
                      <p className="text-[14px] font-normal leading-[1.5] text-white/90">
                        {highlight.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5 – YOUR EXPERIENCE */}
        <section
          id="experience"
          className="w-full min-h-screen flex items-center text-white border-t border-white/[0.12] px-5 sm:px-8 lg:px-10 py-24 md:py-32"
        >
          <div className="max-w-4xl mx-auto text-center w-full">
            <p className="text-[13px] font-medium text-white/75 mb-3">
              05 · Your Experience
            </p>
            <h2 className="text-[36px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-white [text-wrap:balance]">
              Your Style. Your Measurements. Your Identity.
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-[15px] sm:text-[16px] font-normal leading-[1.55] text-white">
              Every individual has a unique style. Visit our boutique and
              discover a personalized menswear experience designed around your
              preferences.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openModal("appointment")}
                className="group inline-flex items-center gap-3 rounded-full bg-white pl-5 pr-1.5 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-black hover:bg-white/95 active:scale-[0.98] transition-all duration-150 cursor-pointer"
              >
                <span className="whitespace-nowrap">Book an Appointment</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0066FF] text-white transition-transform duration-150 group-hover:scale-105 shrink-0">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => openModal("contact")}
                className="rounded-full bg-white/[0.12] backdrop-blur-md border border-white/[0.15] hover:bg-white/[0.20] px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Us
              </button>

              <button
                type="button"
                onClick={() => openModal("store")}
                className="rounded-full bg-white/[0.12] backdrop-blur-md border border-white/[0.15] hover:bg-white/[0.20] px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Visit Our Store
              </button>
            </div>

            <p className="mt-14 text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] text-white">
              Make Every Moment Count.
            </p>
          </div>
        </section>

        {/* Quiet Footer */}
        <footer className="w-full bg-black/60 backdrop-blur-md text-white border-t border-white/[0.12] px-5 sm:px-8 lg:px-10 py-8">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-[16px] font-bold tracking-[-0.03em] text-white">
              ATELIER
            </span>
            <div className="flex flex-wrap items-center justify-center gap-6 text-[13px] text-white/80">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => scrollToSection(item.key)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="text-[12.5px] text-white/60">
              Premium Menswear &amp; Tailoring
            </span>
          </div>
        </footer>
      </div>

      {/* Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm flex justify-end"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-black border-l border-white/15 h-full p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-10">
                <span className="text-[22px] font-bold tracking-[-0.03em] text-white">
                  ATELIER
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="h-9 w-9 rounded-full bg-white/[0.14] hover:bg-white/[0.24] flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeNav === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => scrollToSection(item.key)}
                      className={`w-full text-left rounded-2xl px-4 py-3 text-[17px] font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "bg-white text-black"
                          : "text-white hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-white/15">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openModal("appointment");
                }}
                className="w-full inline-flex items-center justify-between rounded-full bg-white pl-5 pr-1.5 py-1.5 text-[14px] font-medium text-black hover:bg-white/95 transition-colors cursor-pointer"
              >
                <span>Book an Appointment</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0066FF] text-white">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                </span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Appointment / Contact / Store Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={resetModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[24px] bg-[#0A0A0A] border border-white/15 p-6 sm:p-7 text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h2
                  id="modal-title"
                  className="text-[22px] font-medium tracking-[-0.02em] text-white"
                >
                  {modalMode === "store"
                    ? "Visit Our Store"
                    : modalMode === "contact"
                      ? "Contact Us"
                      : "Book an Appointment"}
                </h2>
                <p className="mt-1 text-[14px] text-white/80">
                  {modalMode === "store"
                    ? "Private fitting lounge and tailoring studio."
                    : "Personalized menswear consultation around your preferences."}
                </p>
              </div>
              <button
                type="button"
                onClick={resetModal}
                aria-label="Close modal"
                className="h-8 w-8 rounded-full bg-white/[0.14] hover:bg-white/[0.24] flex items-center justify-center text-white shrink-0 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modalMode === "store" ? (
              <div className="space-y-4">
                <div className="rounded-2xl bg-white/[0.06] border border-white/15 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-white font-medium text-[15px]">
                    <MapPin className="h-4 w-4 text-[#0066FF]" />
                    <span>Flagship Tailoring Boutique</span>
                  </div>
                  <p className="text-[13.5px] text-white/85 leading-[1.5]">
                    24 Savile Row Gallery, Suite 2
                    <br />
                    Monday – Saturday · 10:00 – 19:00
                  </p>
                </div>
                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={resetModal}
                    className="rounded-full bg-white/[0.12] hover:bg-white/[0.2] px-4 py-2 text-[14px] font-medium text-white transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMode("appointment")}
                    className="rounded-full bg-white px-5 py-2 text-[14px] font-medium text-black hover:bg-white/95 transition-colors cursor-pointer"
                  >
                    Book an Appointment
                  </button>
                </div>
              </div>
            ) : submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#0066FF] text-white">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="text-[18px] font-medium text-white">
                  Request confirmed
                </h3>
                <p className="mt-2 text-[14px] text-white/80">
                  Thank you, {fullName}. Our master tailor team will contact you
                  at {email} regarding {preference}.
                </p>
                <button
                  type="button"
                  onClick={resetModal}
                  className="mt-6 rounded-full bg-white px-6 py-2 text-[14px] font-medium text-black hover:bg-white/90 transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="client-name"
                    className="block text-[13px] font-medium text-white mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alexander Bennett"
                    className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="client-email"
                    className="block text-[13px] font-medium text-white mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="client-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="interest-select"
                    className="block text-[13px] font-medium text-white mb-1.5"
                  >
                    Interest
                  </label>
                  <select
                    id="interest-select"
                    value={preference}
                    onChange={(e) => setPreference(e.target.value)}
                    className="w-full rounded-xl bg-[#111111] border border-white/15 px-3.5 py-2.5 text-[14px] text-white focus:outline-none focus:border-white"
                  >
                    <option value="Classic Suits">Classic Suits</option>
                    <option value="Modern Fit Suits">Modern Fit Suits</option>
                    <option value="Business Attire">Business Attire</option>
                    <option value="Formal Wear">Formal Wear</option>
                    <option value="Leather Bags">Leather Bags</option>
                    <option value="Premium Shirts">Premium Shirts</option>
                    <option value="Ties & Pocket Squares">
                      Ties &amp; Pocket Squares
                    </option>
                    <option value="Belts & Accessories">
                      Belts &amp; Accessories
                    </option>
                    <option value="Personalized Fitting">
                      Personalized Fitting
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="client-notes"
                    className="block text-[13px] font-medium text-white mb-1.5"
                  >
                    Notes (optional)
                  </label>
                  <textarea
                    id="client-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred date, occasion, or measurement notes"
                    className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-white resize-none"
                  />
                </div>

                {formError && (
                  <p className="text-[13px] text-red-400">{formError}</p>
                )}

                <div className="pt-1 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={resetModal}
                    className="rounded-full bg-white/[0.12] hover:bg-white/[0.2] px-4 py-2 text-[14px] font-medium text-white transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-white px-5 py-2 text-[14px] font-medium text-black hover:bg-white/95 transition-colors cursor-pointer"
                  >
                    Submit request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
