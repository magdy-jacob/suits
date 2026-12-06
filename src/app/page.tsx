"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Check,
  MapPin,
  Scissors,
  ShoppingBag,
  X,
} from "lucide-react";
import ScrollCanvas from "@/components/ScrollCanvas";
import { initSiteMotion } from "@/lib/motion";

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

function PrimaryButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-cream py-1.5 pl-5 pr-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-olive-950 transition-all duration-200 hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-300"
    >
      <span className="whitespace-nowrap">{label}</span>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-olive-600 text-cream transition-transform duration-200 group-hover:scale-105">
        <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
      </span>
    </button>
  );
}

function GhostButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer whitespace-nowrap rounded-full border border-olive-600/60 bg-olive-900/50 px-5 py-2.5 text-[13.5px] font-medium text-cream/90 transition-colors duration-200 hover:border-olive-400/70 hover:bg-olive-800/70 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-300"
    >
      {label}
    </button>
  );
}

function Eyebrow({
  index,
  label,
  centered = false,
}: {
  index: string;
  label: string;
  centered?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
    >
      <span className="h-px w-8 bg-olive-500" aria-hidden="true" />
      <span className="text-[10.5px] font-medium uppercase tracking-[0.32em] text-olive-300">
        {index} / {label}
      </span>
    </div>
  );
}

export default function Home() {
  const [activeNav, setActiveNav] = useState<NavKey>("entrance");
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>("appointment");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [preference, setPreference] = useState("Classic Suits");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", () => ScrollTrigger.update());

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const refreshTimer = window.setTimeout(refresh, 700);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    return initSiteMotion(rootRef.current);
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
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 },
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
    <div
      ref={rootRef}
      className="relative w-full text-cream selection:bg-olive-300 selection:text-olive-950"
    >
      <ScrollCanvas />

      <div className="relative w-full" style={{ zIndex: 10 }}>
        {/* SECTION 1 – THE ENTRANCE */}
        <section
          id="entrance"
          className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-5 pb-8 pt-5 text-cream sm:px-8 lg:px-10"
        >
          <header className="relative z-20 grid w-full grid-cols-2 items-center md:grid-cols-3">
            <div className="justify-self-start">
              <a
                href="#entrance"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("entrance");
                }}
                className="shrink-0 whitespace-nowrap text-[22px] font-bold tracking-[-0.03em] text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-300 sm:text-[24px]"
              >
                ATELIER
              </a>
            </div>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center justify-center justify-self-center gap-1.5 md:flex"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => scrollToSection(item.key)}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-300 ${
                      isActive
                        ? "border-cream bg-cream text-olive-950"
                        : "border-olive-600/50 bg-olive-950/45 text-cream/85 backdrop-blur-md hover:border-olive-500/70 hover:bg-olive-900/70 hover:text-cream"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center justify-self-end">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-olive-600/50 bg-olive-950/45 px-4 py-1.5 text-[13.5px] font-medium text-cream/85 backdrop-blur-md transition-colors duration-150 hover:border-olive-500/70 hover:bg-olive-900/70 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-300"
              >
                Open menu
              </button>
            </div>
          </header>

          <main className="relative z-10 mt-12 flex flex-col items-center px-2 text-center sm:mt-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[190%] w-[130%] -translate-x-1/2 -translate-y-1/2"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(18,21,13,0.56) 0%, rgba(18,21,13,0.32) 48%, rgba(18,21,13,0) 74%)",
              }}
            />
            <h1 className="max-w-4xl text-[38px] font-medium leading-[1.04] tracking-[-0.035em] text-cream [text-wrap:balance] sm:text-[46px] md:text-[58px]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-hero-line className="block">
                  Elegance Begins Here.
                </span>
              </span>
            </h1>

            <p
              data-hero-fade
              className="mt-4 max-w-xl text-[14px] font-normal leading-[1.5] tracking-[-0.01em] text-cream/85 sm:text-[15px]"
            >
              Discover a world where timeless elegance meets modern
              sophistication. Explore our carefully curated collection of
              premium menswear.
            </p>

            <div data-hero-fade className="mt-6">
              <PrimaryButton
                label="Explore The Collection"
                onClick={() => scrollToSection("collection")}
              />
            </div>
          </main>

          <div
            aria-label="Featured menswear categories"
            className="relative z-10 mt-10 flex w-full flex-col gap-4 sm:mt-12 md:flex-row md:items-stretch md:justify-between"
          >
            <article
              data-hero-fade
              className="flex w-full flex-col justify-between rounded-[18px] border border-olive-700/55 bg-olive-950/50 p-5 text-left backdrop-blur-md md:w-[320px]"
            >
              <div>
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-[9px] border border-olive-500/60 bg-olive-900">
                  <Scissors className="h-4 w-4 stroke-[2.25] text-olive-300" />
                </div>
                <p className="mb-1 text-[10.5px] font-medium uppercase tracking-[0.18em] text-olive-200/80">
                  The art of tailoring
                </p>
                <h2 className="mb-1.5 text-[18px] font-medium tracking-[-0.02em] text-cream">
                  The Perfect Fit.
                </h2>
                <p className="text-[13px] font-normal leading-[1.5] text-cream/80">
                  Discover exceptional suits crafted for timeless elegance and
                  confidence.
                </p>
              </div>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => scrollToSection("collection")}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-olive-200 transition-opacity hover:opacity-75"
                >
                  <span>Explore suits</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>

            <article
              data-hero-fade
              className="flex w-full flex-col justify-between rounded-[18px] border border-olive-700/55 bg-olive-950/50 p-5 text-left backdrop-blur-md md:w-[320px]"
            >
              <div>
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-[9px] border border-olive-500/60 bg-olive-900">
                  <ShoppingBag className="h-4 w-4 stroke-[2.25] text-olive-300" />
                </div>
                <p className="mb-1 text-[10.5px] font-medium uppercase tracking-[0.18em] text-olive-200/80">
                  The finishing touch
                </p>
                <h2 className="mb-1.5 text-[18px] font-medium tracking-[-0.02em] text-cream">
                  Beyond the Suit.
                </h2>
                <p className="text-[13px] font-normal leading-[1.5] text-cream/80">
                  Elevate your style with refined accessories and carefully
                  selected essentials.
                </p>
              </div>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => scrollToSection("essentials")}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-olive-200 transition-opacity hover:opacity-75"
                >
                  <span>Discover accessories</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 2 – THE COLLECTION: editorial index */}
        <section
          id="collection"
          className="relative w-full border-t border-olive-800/70 bg-olive-900/58 px-5 py-24 text-cream sm:px-8 md:py-32 lg:px-10"
        >
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="grid grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div
                  data-pin-heading
                  className="lg:sticky lg:top-[18vh] lg:pr-6"
                >
                  <Eyebrow index="02" label="The Collection" />

                  <h2 className="mt-7 text-[40px] font-medium leading-[0.96] tracking-[-0.038em] text-cream sm:text-[52px] lg:text-[58px]">
                    <span className="block">Designed to</span>
                    <span className="block">
                      Make an{" "}
                      <span className="text-olive-300">Impression.</span>
                    </span>
                  </h2>

                  <p
                    data-field
                    className="mt-6 max-w-[34ch] text-[15px] font-normal leading-[1.65] text-sand/80"
                  >
                    Discover refined tailoring, timeless silhouettes, and
                    carefully selected styles designed for every important
                    occasion.
                  </p>

                  <dl className="mt-10 grid max-w-sm grid-cols-2 gap-6 border-t border-olive-700/60 pt-6">
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.28em] text-sand/50">
                        Categories
                      </dt>
                      <dd className="mt-1.5 text-[24px] font-medium tabular-nums text-cream">
                        04
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.28em] text-sand/50">
                        Alterations
                      </dt>
                      <dd className="mt-1.5 text-[24px] font-medium text-cream">
                        In-house
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-9">
                    <PrimaryButton
                      label="Discover Our Collection"
                      onClick={() => openModal("appointment", "Classic Suits")}
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ul className="border-b border-olive-800/70">
                  {COLLECTION_CATEGORIES.map((category, index) => (
                    <li
                      key={category.title}
                      data-slide={index % 2 === 0 ? "left" : "right"}
                      className="border-t border-olive-800/70"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          openModal("appointment", category.title)
                        }
                        className="group grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-start gap-5 py-7 text-left transition-colors duration-200 hover:bg-olive-900/45 md:gap-7 md:py-9"
                      >
                        <span className="pt-2 text-[11px] font-medium tabular-nums tracking-[0.1em] text-olive-400">
                          0{index + 1}
                        </span>

                        <span className="block">
                          <span className="block text-[11px] uppercase tracking-[0.22em] text-sand/50">
                            {category.subtitle}
                          </span>
                          <span className="mt-2.5 block text-[24px] font-medium leading-tight tracking-[-0.025em] text-cream transition-colors duration-200 group-hover:text-olive-200 md:text-[30px]">
                            {category.title}
                          </span>
                          <span className="mt-3 block max-w-[46ch] text-[14px] font-normal leading-[1.6] text-sand/85">
                            {category.detail}
                          </span>
                        </span>

                        <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-olive-600/60 text-olive-200 transition-all duration-200 group-hover:border-olive-400 group-hover:bg-olive-500 group-hover:text-olive-950">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 – THE ESSENTIALS: staggered mosaic */}
        <section
          id="essentials"
          className="relative w-full border-t border-olive-800/70 bg-olive-900/52 px-5 py-24 text-cream sm:px-8 md:py-32 lg:px-10"
        >
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="grid grid-cols-12 gap-4 md:gap-5">
              <div
                data-slide="left"
                className="col-span-12 flex flex-col justify-between border border-olive-600/40 bg-olive-700/85 p-8 md:p-10 lg:col-span-5 lg:row-span-2"
              >
                <Eyebrow index="03" label="The Essentials" />

                <div className="mt-10">
                  <h2 className="text-[38px] font-medium leading-[0.98] tracking-[-0.038em] text-cream sm:text-[46px]">
                    The Details
                    <br />
                    Define You.
                  </h2>
                  <p
                    data-field
                    className="mt-5 max-w-[32ch] text-[14.5px] font-normal leading-[1.6] text-cream/80"
                  >
                    Complete your look with carefully selected accessories and
                    essential pieces that bring sophistication to every outfit.
                  </p>
                </div>

                <div className="mt-10">
                  <PrimaryButton
                    label="Explore Accessories"
                    onClick={() => openModal("appointment", "Leather Bags")}
                  />
                </div>
              </div>

              {/* tile 1 – wide */}
              <article
                data-slide="right"
                data-parallax="0.25"
                className="group relative col-span-12 overflow-hidden border border-olive-700/55 bg-olive-850/70 p-7 transition-colors duration-300 hover:border-olive-500/70 md:p-9 lg:col-span-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 text-[92px] font-medium leading-none tracking-[-0.05em] text-olive-800 transition-colors duration-300 group-hover:text-olive-700"
                >
                  01
                </span>
                <div className="relative max-w-[34ch]">
                  <p className="text-[10.5px] uppercase tracking-[0.24em] text-sand/50">
                    {ESSENTIALS_CATEGORIES[0].subtitle}
                  </p>
                  <h3 className="mt-3 text-[26px] font-medium tracking-[-0.025em] text-cream md:text-[30px]">
                    {ESSENTIALS_CATEGORIES[0].title}
                  </h3>
                  <p
                    data-field
                    className="mt-3 text-[13.5px] font-normal leading-[1.6] text-sand/85"
                  >
                    {ESSENTIALS_CATEGORIES[0].detail}
                  </p>
                </div>
                <span className="mt-7 flex h-px w-16 bg-olive-600 transition-all duration-300 group-hover:w-28 group-hover:bg-olive-300" />
              </article>

              {/* tile 2 */}
              <article
                data-parallax="0.45"
                className="group relative col-span-12 overflow-hidden border border-olive-700/55 bg-olive-850/55 p-7 transition-colors duration-300 hover:border-olive-500/70 sm:col-span-6 md:p-8 lg:col-span-4 lg:mt-10"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-4 text-[68px] font-medium leading-none tracking-[-0.05em] text-olive-800 transition-colors duration-300 group-hover:text-olive-700"
                >
                  02
                </span>
                <p className="relative text-[10.5px] uppercase tracking-[0.24em] text-sand/50">
                  {ESSENTIALS_CATEGORIES[1].subtitle}
                </p>
                <h3 className="relative mt-3 text-[22px] font-medium tracking-[-0.025em] text-cream">
                  {ESSENTIALS_CATEGORIES[1].title}
                </h3>
                <p
                  data-field
                  className="relative mt-3 text-[13px] font-normal leading-[1.6] text-sand/85"
                >
                  {ESSENTIALS_CATEGORIES[1].detail}
                </p>
                <span className="mt-6 flex h-px w-12 bg-olive-600 transition-all duration-300 group-hover:w-24 group-hover:bg-olive-300" />
              </article>

              {/* tile 3 */}
              <article
                data-parallax="0.15"
                className="group relative col-span-12 overflow-hidden border border-olive-700/55 bg-olive-850/55 p-7 transition-colors duration-300 hover:border-olive-500/70 sm:col-span-6 md:p-8 lg:col-span-3 lg:mt-24"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-4 text-[68px] font-medium leading-none tracking-[-0.05em] text-olive-800 transition-colors duration-300 group-hover:text-olive-700"
                >
                  03
                </span>
                <p className="relative text-[10.5px] uppercase tracking-[0.24em] text-sand/50">
                  {ESSENTIALS_CATEGORIES[2].subtitle}
                </p>
                <h3 className="relative mt-3 text-[22px] font-medium tracking-[-0.025em] text-cream">
                  {ESSENTIALS_CATEGORIES[2].title}
                </h3>
                <p
                  data-field
                  className="relative mt-3 text-[13px] font-normal leading-[1.6] text-sand/85"
                >
                  {ESSENTIALS_CATEGORIES[2].detail}
                </p>
                <span className="mt-6 flex h-px w-12 bg-olive-600 transition-all duration-300 group-hover:w-24 group-hover:bg-olive-300" />
              </article>

              {/* tile 4 – horizontal band */}
              <article
                data-slide="left"
                className="group col-span-12 grid grid-cols-1 items-center gap-6 border border-olive-700/55 bg-olive-850/40 p-7 transition-colors duration-300 hover:border-olive-500/70 md:grid-cols-[auto_1fr_auto] md:gap-10 md:p-9"
              >
                <span
                  aria-hidden="true"
                  className="text-[64px] font-medium leading-none tracking-[-0.05em] text-olive-700 md:text-[86px]"
                >
                  04
                </span>
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.24em] text-sand/50">
                    {ESSENTIALS_CATEGORIES[3].subtitle}
                  </p>
                  <h3 className="mt-2 text-[24px] font-medium tracking-[-0.025em] text-cream md:text-[28px]">
                    {ESSENTIALS_CATEGORIES[3].title}
                  </h3>
                  <p
                    data-field
                    className="mt-2.5 max-w-[58ch] text-[13.5px] font-normal leading-[1.6] text-sand/85"
                  >
                    {ESSENTIALS_CATEGORIES[3].detail}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openModal("appointment", ESSENTIALS_CATEGORIES[3].title)
                  }
                  aria-label={`Enquire about ${ESSENTIALS_CATEGORIES[3].title}`}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-olive-600/60 text-olive-200 transition-all duration-200 hover:border-olive-400 hover:bg-olive-500 hover:text-olive-950"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 4 – THE CRAFTSMANSHIP: pinned statement + chapters */}
        <section
          id="craftsmanship"
          className="relative w-full border-t border-olive-800/70 bg-olive-900/52 text-cream"
        >
          <div data-sticky-track className="relative h-[200vh]">
            <div className="sticky top-0 flex h-screen items-center justify-center px-5 sm:px-8 lg:px-10">
              <div
                data-pin-center
                className="mx-auto w-full max-w-[1120px] text-center"
              >
                <Eyebrow index="04" label="Craftsmanship" centered />

                <h2 className="mx-auto mt-8 max-w-[15ch] text-[40px] font-medium leading-[0.95] tracking-[-0.04em] text-cream sm:text-[56px] lg:text-[68px]">
                  Excellence Is in Every Stitch.
                </h2>

                <p
                  data-reveal
                  className="mx-auto mt-6 max-w-[54ch] text-[15px] font-normal leading-[1.65] text-sand/80"
                >
                  True elegance lives in the details. From the texture of
                  carefully selected fabrics to the precision of fine tailoring,
                  every detail contributes to a distinctive experience.
                </p>

                <div className="mt-9 flex justify-center">
                  <PrimaryButton
                    label="Discover Our Craft"
                    onClick={() =>
                      openModal("appointment", "Personalized Fitting")
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[1120px] px-5 pb-24 sm:px-8 md:pb-32 lg:px-10">
            {CRAFTSMANSHIP_HIGHLIGHTS.map((highlight, index) => {
              const flip = index % 2 === 1;
              return (
                <article
                  key={highlight.num}
                  data-slide={flip ? "right" : "left"}
                  className="grid grid-cols-12 items-center gap-x-6 gap-y-4 border-t border-olive-800/70 py-14 md:py-20"
                >
                  <span
                    aria-hidden="true"
                    className={`col-span-12 text-[86px] font-medium leading-[0.78] tracking-[-0.05em] text-olive-700 md:col-span-4 md:text-[132px] ${
                      flip ? "md:order-3 md:text-right" : "md:order-1"
                    }`}
                  >
                    {highlight.num}
                  </span>
                  <div
                    className={`col-span-12 md:col-span-8 ${
                      flip ? "md:order-2 md:pr-8" : "md:order-2 md:pl-8"
                    }`}
                  >
                    <h3 className="text-[26px] font-medium tracking-[-0.03em] text-cream md:text-[34px]">
                      {highlight.title}
                    </h3>
                    <p
                      data-field
                      className="mt-4 max-w-[58ch] text-[14.5px] font-normal leading-[1.65] text-sand/85"
                    >
                      {highlight.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 5 – YOUR EXPERIENCE */}
        <section
          id="experience"
          className="relative w-full border-t border-olive-800/70 bg-olive-900/58 px-5 py-24 text-cream sm:px-8 md:py-32 lg:px-10"
        >
          <div className="mx-auto w-full max-w-4xl text-center">
            <Eyebrow index="05" label="Your Experience" centered />

            <h2 className="mx-auto mt-7 max-w-[18ch] text-[36px] font-medium leading-[1] tracking-[-0.038em] text-cream sm:text-[48px]">
              Your Style. Your Measurements. Your Identity.
            </h2>

            <p
              data-field
              className="mx-auto mt-5 max-w-2xl text-[15px] font-normal leading-[1.6] text-sand/80 sm:text-[16px]"
            >
              Every individual has a unique style. Visit our boutique and
              discover a personalized menswear experience designed around your
              preferences.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <PrimaryButton
                label="Book an Appointment"
                onClick={() => openModal("appointment")}
              />
              <GhostButton
                label="Contact Us"
                onClick={() => openModal("contact")}
              />
              <GhostButton
                label="Visit Our Store"
                onClick={() => openModal("store")}
              />
            </div>

            <p className="mt-16 text-[20px] font-medium tracking-[-0.02em] text-olive-200 sm:text-[24px]">
              Make Every Moment Count.
            </p>
          </div>
        </section>

        <footer className="w-full border-t border-olive-800/70 bg-olive-950/72 px-5 py-8 text-cream sm:px-8 lg:px-10">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 sm:flex-row">
            <span className="text-[16px] font-bold tracking-[-0.03em] text-cream">
              ATELIER
            </span>
            <div className="flex flex-wrap items-center justify-center gap-6 text-[13px] text-sand/85">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => scrollToSection(item.key)}
                  className="cursor-pointer transition-colors hover:text-cream"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="text-[12.5px] text-sand/50">
              Premium Menswear &amp; Tailoring
            </span>
          </div>
        </footer>
      </div>

      {/* Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-olive-950/80 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-sm flex-col justify-between border-l border-olive-700/60 bg-olive-950 p-7"
          >
            <div>
              <div className="mb-10 flex items-center justify-between">
                <span className="text-[22px] font-bold tracking-[-0.03em] text-cream">
                  ATELIER
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-olive-700/60 bg-olive-900 text-cream transition-colors hover:bg-olive-800"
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
                      className={`w-full cursor-pointer rounded-2xl px-4 py-3 text-left text-[17px] font-medium transition-colors ${
                        isActive
                          ? "bg-cream text-olive-950"
                          : "text-cream hover:bg-olive-900"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-olive-700/60 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openModal("appointment");
                }}
                className="inline-flex w-full cursor-pointer items-center justify-between rounded-full bg-cream py-1.5 pl-5 pr-1.5 text-[14px] font-medium text-olive-950 transition-colors hover:bg-white"
              >
                <span>Book an Appointment</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-olive-600 text-cream">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-olive-950/85 p-4 backdrop-blur-sm"
          onClick={resetModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[24px] border border-olive-700/60 bg-olive-900 p-6 text-cream shadow-2xl sm:p-7"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="modal-title"
                  className="text-[22px] font-medium tracking-[-0.02em] text-cream"
                >
                  {modalMode === "store"
                    ? "Visit Our Store"
                    : modalMode === "contact"
                      ? "Contact Us"
                      : "Book an Appointment"}
                </h2>
                <p className="mt-1 text-[14px] text-sand/85">
                  {modalMode === "store"
                    ? "Private fitting lounge and tailoring studio."
                    : "Personalized menswear consultation around your preferences."}
                </p>
              </div>
              <button
                type="button"
                onClick={resetModal}
                aria-label="Close modal"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-olive-700/60 bg-olive-850 text-cream transition-colors hover:bg-olive-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modalMode === "store" ? (
              <div className="space-y-4">
                <div className="space-y-2 rounded-2xl border border-olive-700/60 bg-olive-850/70 p-4">
                  <div className="flex items-center gap-2 text-[15px] font-medium text-cream">
                    <MapPin className="h-4 w-4 text-olive-300" />
                    <span>Flagship Tailoring Boutique</span>
                  </div>
                  <p className="text-[13.5px] leading-[1.5] text-sand/80">
                    24 Savile Row Gallery, Suite 2
                    <br />
                    Monday – Saturday · 10:00 – 19:00
                  </p>
                </div>
                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={resetModal}
                    className="cursor-pointer rounded-full border border-olive-700/60 bg-olive-850 px-4 py-2 text-[14px] font-medium text-cream transition-colors hover:bg-olive-800"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMode("appointment")}
                    className="cursor-pointer rounded-full bg-cream px-5 py-2 text-[14px] font-medium text-olive-950 transition-colors hover:bg-white"
                  >
                    Book an Appointment
                  </button>
                </div>
              </div>
            ) : submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-olive-500 text-olive-950">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="text-[18px] font-medium text-cream">
                  Request confirmed
                </h3>
                <p className="mt-2 text-[14px] text-sand/80">
                  Thank you, {fullName}. Our master tailor team will contact you
                  at {email} regarding {preference}.
                </p>
                <button
                  type="button"
                  onClick={resetModal}
                  className="mt-6 cursor-pointer rounded-full bg-cream px-6 py-2 text-[14px] font-medium text-olive-950 transition-colors hover:bg-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="client-name"
                    className="mb-1.5 block text-[13px] font-medium text-cream"
                  >
                    Full name
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alexander Bennett"
                    className="w-full rounded-xl border border-olive-700/60 bg-olive-850/70 px-3.5 py-2.5 text-[14px] text-cream placeholder:text-sand/35 focus:border-olive-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="client-email"
                    className="mb-1.5 block text-[13px] font-medium text-cream"
                  >
                    Email address
                  </label>
                  <input
                    id="client-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full rounded-xl border border-olive-700/60 bg-olive-850/70 px-3.5 py-2.5 text-[14px] text-cream placeholder:text-sand/35 focus:border-olive-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="interest-select"
                    className="mb-1.5 block text-[13px] font-medium text-cream"
                  >
                    Interest
                  </label>
                  <select
                    id="interest-select"
                    value={preference}
                    onChange={(e) => setPreference(e.target.value)}
                    className="w-full rounded-xl border border-olive-700/60 bg-olive-850 px-3.5 py-2.5 text-[14px] text-cream focus:border-olive-400 focus:outline-none"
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
                    className="mb-1.5 block text-[13px] font-medium text-cream"
                  >
                    Notes (optional)
                  </label>
                  <textarea
                    id="client-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred date, occasion, or measurement notes"
                    className="w-full resize-none rounded-xl border border-olive-700/60 bg-olive-850/70 px-3.5 py-2.5 text-[14px] text-cream placeholder:text-sand/35 focus:border-olive-400 focus:outline-none"
                  />
                </div>

                {formError && (
                  <p className="text-[13px] text-red-300">{formError}</p>
                )}

                <div className="flex items-center justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={resetModal}
                    className="cursor-pointer rounded-full border border-olive-700/60 bg-olive-850 px-4 py-2 text-[14px] font-medium text-cream transition-colors hover:bg-olive-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-cream px-5 py-2 text-[14px] font-medium text-olive-950 transition-colors hover:bg-white"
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
