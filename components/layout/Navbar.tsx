"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Phone, X, ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import NpfAdmissionsForm from "@/components/NpfAdmissionsForm";
import { stickyContactLinks } from "@/lib/sticky-contact";

const navItems = [
  { name: "Home", href: "/" },
  {
    name: "About", href: "/about", dropdown: [
      { name: "Seedling Leadership", href: "/about/leadership" },
      { name: "Mission and Values", href: "/about/mission" },
      { name: "Our Standards", href: "/about/standards" },
      // { name: "Seedling Legacy", href: "/about/legacy" },
    ]
  },
  {
    name: "Cambridge Canvas", href: "/cambridge-canvas",
    // dropdown: [
    //   { name: "Your Path Your Way", href: "/why-cambridge/path" },
    //   { name: "International Cambridge", href: "/why-cambridge/international" },
    //   { name: "Pedagogy", href: "/why-cambridge/pedagogy" },
    // ]
  },
  {
    name: "Academics", href: "/curriculum", dropdown: [
      // { name: "Cambridge Early Years", href: "/academics/early-years" },
      { name: "Cambridge Primary", href: "/academics/primary" },
      { name: "Cambridge Lower Secondary", href: "/academics/lower-secondary" },
      { name: "Cambridge Upper Secondary", href: "/academics/upper-secondary" },
      { name: "Cambridge Advanced", href: "/academics/advanced" },
    ]
  },
  {
    name: "School Life", href: "/school-life",
  },
  {
    name: "Admissions", href: "/admissions", dropdown: [
      { name: "Procedure", href: "/admissions" },
      // { name: "Transport Facility", href: "/transport-facility" },
      // { name: "Result", href: "/result" },
    ]
  },
  {
    name: "Campuses", href: "/campuses", dropdown: [
      { name: "SIA", href: "/campuses/sia" },
      { name: "SMIA", href: "/campuses/smia" },
    ]
  },
];

const announcements = [
  "Admissions open for 2026–27 Academic Session",
  "Scholarship available for meritorious students in Academics & Sports",
  "Parent counselling available online & offline",
  "Seedling International Academy wins State-level inter-school debate championship",
];

const schools = [
  "Seedling International Academy (Cambridge), Jawahar Nagar, Jaipur",
];

function SearchPopup({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      // Autofocus shortly after the popup mounts
      const t = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const suggestions = [
    { label: "Admissions", href: "/admissions" },
    { label: "School Life", href: "/school-life" },
    { label: "SIA", href: "/campuses/sia" },
    { label: "Our Campus", href: "/campuses" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (q) {
      onClose();
      router.push(`/search?q=${encodeURIComponent(q)}`);
    }
  };

  const handleSuggestionClick = (suggestion: { label: string; href: string }) => {
    onClose();
    router.push(suggestion.href);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-ink/60 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed left-1/2 top-24 z-[210] w-[calc(100%-2rem)] max-w-[640px] [translate:-50%_0] bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col"
          >
            <form onSubmit={handleSubmit} className="flex items-center gap-3 px-5 sm:px-7 py-4 sm:py-5 border-b border-neutral-200">
              <svg className="w-5 h-5 text-neutral-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the school..."
                className="flex-1 min-w-0 bg-transparent outline-none font-playfair text-lg sm:text-xl text-text-base placeholder:text-[#8c8c8c]"
              />
              <button
                type="button"
                onClick={onClose}
                className="flex items-center justify-center w-9 h-9 rounded-full border-2 border-[#133844]/80 text-[#133844] hover:bg-[#133844] hover:text-white transition-colors flex-shrink-0"
                aria-label="Close search"
              >
                <X className="w-4 h-4" strokeWidth={2} />
              </button>
            </form>

            <div className="px-5 sm:px-7 py-5">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-text-light mb-3">Quick Links</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => handleSuggestionClick(s)}
                    className="px-4 py-2 rounded-full bg-[#133844]/5 hover:bg-royal-blue hover:text-white text-sm font-semibold text-[#133844] transition-colors"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function InquiryPopup({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [widgetHeight, setWidgetHeight] = useState(600);

  useEffect(() => {
    if (!isOpen) return;
    const updateWidgetHeight = () => {
      setWidgetHeight(Math.max(360, Math.floor(window.innerHeight * 0.92 - 110)));
    };
    updateWidgetHeight();
    window.addEventListener("resize", updateWidgetHeight);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", updateWidgetHeight);
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-ink/60 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-[210] flex max-h-[92vh] w-[calc(100%-2rem)] max-w-[560px] [translate:-50%_-50%] flex-col overflow-hidden rounded-lg bg-white shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-popup-title"
          >
            <div className="relative shrink-0 px-8 pb-3 pt-7">
              <h3 id="inquiry-popup-title" className="text-center font-playfair text-3xl font-semibold tracking-tight text-ink">Enquiry Form</h3>
              <button
                onClick={onClose}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#133844]/80 text-[#133844] transition-colors hover:bg-[#133844] hover:text-white"
                aria-label="Close enquiry form"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-hidden px-4 pb-5 sm:px-6">
              <NpfAdmissionsForm height={widgetHeight} />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function DesktopNav({ pathname }: { pathname: string }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const handleEnter = (name: string) => {
    cancelClose();
    setOpenMenu(name);
  };

  const handleLeaveArea = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160);
  };

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav
      className="hidden xl:flex items-center gap-0.5 flex-shrink min-w-0"
      aria-label="Primary"
      onMouseLeave={handleLeaveArea}
    >
      {navItems.filter((item) => item.name !== "Home").map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + "/") ||
          (item.name === "Academics" && pathname.startsWith("/academics/"));
        const hasDropdown = !!item.dropdown;
        const isOpen = openMenu === item.name;

        return (
          <div
            key={item.name}
            className="relative"
            onMouseEnter={() => hasDropdown && handleEnter(item.name)}
          >
            {/* Keep the parent page crawlable and expose dropdown control separately. */}
            {hasDropdown ? (
              <div className={`inline-flex items-center rounded-full text-[11px] font-black uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap ${
                isActive ? "bg-white text-[#133844] shadow-sm" : "text-[#082630] hover:bg-white/20 hover:text-black"
              }`}>
                <Link
                  href={item.href}
                  onClick={() => setOpenMenu(null)}
                  className="px-3 py-2 rounded-l-full"
                >
                  {item.name}
                </Link>
                <button
                  type="button"
                  aria-label={`Toggle ${item.name} menu`}
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  onClick={() => setOpenMenu(isOpen ? null : item.name)}
                  className="px-2 py-2 rounded-r-full"
                >
                <ChevronDown
                  className={`w-3 h-3 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  strokeWidth={2.5}
                />
                </button>
              </div>
            ) : (
              <Link
                href={item.href}
                className={`group inline-flex items-center gap-1 px-3 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-white text-[#133844] shadow-sm"
                    : "text-[#082630] hover:bg-white/20 hover:text-black"
                }`}
              >
                <span>{item.name}</span>
              </Link>
            )}

            {/* Animated dropdown card with children — appears on hover */}
            {hasDropdown && (
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={cancelClose}
                    onMouseLeave={handleLeaveArea}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-[55]"
                  >
                    {/* Small upward arrow connecting card to parent */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-2 w-3 h-3 rotate-45 bg-white border-l border-t border-hairline" />

                    {/* Card */}
                    <div className="relative w-[260px] bg-white border border-hairline rounded-lg shadow-2xl shadow-black/30 overflow-hidden">
                      {/* Top accent line */}
                      <div className="h-1 bg-gradient-to-r from-[#133844] via-crimson to-[#133844]" />

                      {/* Children list */}
                      <ul className="py-1.5">
                        {item.dropdown!.map((child, idx) => {
                          const isChildActive = pathname === child.href;
                          return (
                            <motion.li
                              key={child.name}
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.18, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
                            >
                              <Link
                                href={child.href}
                                onClick={() => setOpenMenu(null)}
                                className={`group flex items-center gap-3 px-4 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.1em] transition-colors ${
                                  isChildActive
                                    ? "bg-[#133844] text-white"
                                    : "text-ink hover:bg-stone hover:text-crimson"
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors ${
                                    isChildActive
                                      ? "bg-white"
                                      : "bg-ink/30 group-hover:bg-crimson"
                                  }`}
                                />
                                <span className="flex-1">{child.name}</span>
                                <svg
                                  className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2.5}
                                  viewBox="0 0 24 24"
                                  aria-hidden="true"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5 15.75 12 8.25 19.5" />
                                </svg>
                              </Link>
                            </motion.li>
                          );
                        })}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showSearchPopup, setShowSearchPopup] = useState(false);
  const [showInquiryPopup, setShowInquiryPopup] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { call, whatsapp } = stickyContactLinks(pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reset open dropdown when drawer closes
  useEffect(() => {
    if (!isOpen) setOpenDropdown(null);
  }, [isOpen]);

  return (
    <>
      <div className="sticky top-0 left-0 right-0 z-50 bg-royal-blue">
        {/* ── ANNOUNCEMENT TICKER (commented out)
        <div className="overflow-hidden h-8 flex items-center border-b border-white/[0.06]">
          <div className="flex items-center gap-0 whitespace-nowrap animate-marquee">
            {[...announcements, ...announcements].map((a, i) => (
              <span key={i} className="inline-flex items-center gap-4 text-[10.5px] font-medium tracking-[0.12em] uppercase text-white/60 px-8">
                <span className="w-1.5 h-1.5 rounded-full bg-crimson flex-shrink-0 inline-block" />
                {a}
              </span>
            ))}
          </div>
        </div>
        */}

        {/* ── MAIN HEADER ── */}
        <motion.header
          className="bg-royal-blue relative"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Animated shimmer band */}
          <motion.div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink/25 to-transparent pointer-events-none z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="max-w-[1600px] mx-auto px-4 py-4 sm:px-6 lg:px-10 relative z-10">
            <div className="flex items-center justify-between gap-4 lg:gap-6">
              {/* LEFT: Logos side by side */}
              <motion.div
                className="flex-shrink-0 translate-y-2"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href="/" className="flex items-center gap-3 sm:gap-4 md:gap-6">
                  {/* SIA LOGO — full lockup, identical 1550x380 canvas to the SMIA logo
                      so one shared height class renders both at matching scale. */}
                  <Image
                    src="/Logo_SIA_Christmas.png"
                    alt="Seedling International Academy"
                    width={402}
                    height={114}
                    className="h-10 sm:h-12 md:h-14 w-auto object-contain"
                    priority
                  />
                  {/* Cambridge shield divider */}
                  <div className="h-6 w-px bg-ink/15 hidden sm:block" />
                  {/* Cambridge shield logo */}
                  <Image
                    src="/assets/Home/cambridge_shield_v2.webp"
                    alt="Cambridge Shield Logo"
                    width={50}
                    height={50}
                    className="h-10 sm:h-12 md:h-14 w-auto object-contain"
                    priority
                  />
                  <div className="h-6 w-px bg-ink/15 hidden sm:block" />
                  {/* SMIA LOGO — full lockup, same canvas + height class as SIA */}
                  <Image
                    src="/Logo_SMIA_Christmas.png"
                    alt="Seedling Modern International Academy"
                    width={402}
                    height={114}
                    className="h-10 sm:h-12 md:h-14 w-auto object-contain"
                    priority
                  />
                </Link>
              </motion.div>

              {/* INLINE NAV — parent items in header (xl+ only) with animated child cards on hover */}
              <DesktopNav pathname={pathname} />

              {/* RIGHT: Actions */}
              <motion.div
                className="flex items-center gap-3 sm:gap-4 flex-shrink-0"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <Link
                  href="/"
                  className="hidden sm:inline-flex items-center justify-center w-10 h-10 text-[#082630] hover:text-black transition-all hover:scale-110"
                  aria-label="Home"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12 12 2.25 21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
                  </svg>
                </Link>
                <button
                  onClick={() => setShowSearchPopup(true)}
                  className="hidden sm:inline-flex items-center justify-center w-10 h-10 text-[#082630] hover:text-black transition-all hover:scale-110 hover:rotate-6"
                  aria-label="Open search"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                </button>
                <motion.button
                  onClick={() => setIsOpen(true)}
                  className="xl:hidden relative flex items-center gap-0 sm:gap-3 bg-ink text-white p-2.5 sm:px-6 sm:py-3 rounded-full sm:rounded-none overflow-hidden group"
                  aria-label="Open menu"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {/* Shimmer sweep on hover */}
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                  <span className="relative font-black text-[12px] sm:text-[13px] uppercase tracking-[0.2em] hidden sm:inline">Menu</span>
                  <svg className="relative w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
                  </svg>
                </motion.button>
              </motion.div>
            </div>
          </div>
        </motion.header>

        {/* ── MOBILE NAV DRAWER ── */}
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[80] bg-ink/20 backdrop-blur-2xl"
                onClick={() => setIsOpen(false)}
              />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", bounce: 0, duration: 0.5 }}
                className="fixed inset-y-0 right-0 z-[90] w-full sm:w-[480px] sm:max-w-[90%] bg-ivory/95 backdrop-blur-2xl border-l border-hairline overflow-y-auto flex flex-col shadow-2xl"
              >
                <div className="flex items-center justify-end p-4 sm:p-6 border-b border-hairline gap-4">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 text-ink hover:text-ink transition-colors group flex-shrink-0"
                    aria-label="Close menu"
                  >
                    <span className="inline-flex items-center justify-center w-11 h-11 bg-royal-blue text-ink rounded-full transition-colors group-hover:bg-navy group-hover:text-white">
                      <X className="w-5 h-5" strokeWidth={2.5} />
                    </span>
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
                  <div className="flex flex-col gap-1">
                    {navItems.filter(item => item.name !== "Home").map((item) => {
                      const isOpenDrop = openDropdown === item.name;
                      return (
                        <div key={item.name} className="border-b border-hairline pb-3 mb-3">
                          <div className="flex items-center justify-between">
                            {item.dropdown ? (
                              <div className="flex-1 flex items-center gap-3">
                                <Link
                                  href={item.href}
                                  onClick={() => setIsOpen(false)}
                                  className={`flex-1 py-3 text-base font-bold uppercase tracking-wider transition-colors hover:text-crimson ${pathname === item.href || (item.name === "Academics" && pathname.startsWith("/academics/")) ? "text-crimson" : "text-ink"}`}
                                >
                                  {item.name}
                                </Link>
                                <button
                                  type="button"
                                  aria-label={`Toggle ${item.name} submenu`}
                                  aria-expanded={isOpenDrop}
                                  onClick={() => setOpenDropdown(isOpenDrop ? null : item.name)}
                                  className="p-2"
                                >
                                  <ChevronDown
                                    className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${isOpenDrop ? "rotate-180 text-crimson" : "text-ink/50"}`}
                                    strokeWidth={2.5}
                                  />
                                </button>
                              </div>
                            ) : (
                              <Link
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={`flex-1 py-3 text-base font-bold uppercase tracking-wider transition-colors hover:text-crimson ${pathname === item.href ? "text-crimson" : "text-ink"}`}
                              >
                                {item.name}
                              </Link>
                            )}
                          </div>
                          {item.dropdown && (
                            <AnimatePresence initial={false}>
                              {isOpenDrop && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                  className="overflow-hidden"
                                >
                                  <div className="ml-4 sm:ml-6 border-l-2 border-royal-blue/60 pl-4 sm:pl-6 space-y-1 mt-1 pb-1">
                                    {item.dropdown.map((child) => (
                                      <Link
                                        key={child.name}
                                        href={child.href}
                                        onClick={() => setIsOpen(false)}
                                        className={`block py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${pathname === child.href ? "text-crimson" : "text-ink-soft hover:text-ink"}`}
                                      >
                                        {child.name}
                                      </Link>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
      <div className="fixed bottom-5 left-5 z-[110] hidden flex-col items-start gap-3 sm:flex">
        <a
          href={call}
          className="group flex h-12 w-12 items-center justify-start gap-3 overflow-hidden rounded-full border border-white/10 bg-[#133844] px-4 text-white shadow-xl transition-[width,background-color] duration-300 hover:w-[132px] hover:bg-navy"
          aria-label="Call Seedling International Academy"
        >
          <Phone className="w-4 h-4 flex-shrink-0" />
          <span className="whitespace-nowrap text-xs font-black uppercase tracking-widest opacity-0 transition-opacity duration-200 group-hover:opacity-100">Call Us</span>
        </a>

        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-12 w-12 items-center justify-start gap-3 overflow-hidden rounded-full bg-[#25D366] px-4 text-white shadow-xl transition-[width,background-color] duration-300 hover:w-[152px] hover:bg-[#1ebe5d]"
          aria-label="Message Seedling International Academy on WhatsApp"
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <span className="whitespace-nowrap text-xs font-black uppercase tracking-widest opacity-0 transition-opacity duration-200 group-hover:opacity-100">WhatsApp</span>
        </a>
      </div>

      <div className={`fixed right-0 top-1/2 z-[110] -translate-y-1/2 ${isOpen ? "hidden" : "hidden sm:block"}`}>
        <button
          onClick={() => setShowInquiryPopup(true)}
          className="flex h-[164px] w-10 flex-col items-center justify-center gap-2 rounded-l-md border border-r-0 border-white/20 bg-crimson py-4 text-white shadow-xl transition-colors duration-300 hover:bg-crimson-dark"
          aria-label="Open enquiry form"
        >
          <svg className="h-5 w-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m16 4 4 4M4 20l4.5-1 10.1-10.1a2.1 2.1 0 0 0-3-3L5.5 16 4 20Zm10-1h6" />
          </svg>
          <span className="whitespace-nowrap text-xs font-black uppercase tracking-[0.16em] [writing-mode:vertical-rl] [transform:rotate(180deg)]">Enquire Now</span>
        </button>

      </div>

      {/* Back to top — right side, floating, appears after scrolling past hero */}
      <AnimatePresence>
        {showBackToTop && !isOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed right-3 sm:right-6 bottom-5 sm:bottom-8 z-[65] w-11 h-11 bg-ink/85 hover:bg-ink text-white rounded-full shadow-xl backdrop-blur-sm flex items-center justify-center transition-colors"
            aria-label="Back to top"
          >
            <ChevronUp className="w-5 h-5" strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* <style jsx global>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 32s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style> */}
      <InquiryPopup isOpen={showInquiryPopup} onClose={() => setShowInquiryPopup(false)} />
      <SearchPopup isOpen={showSearchPopup} onClose={() => setShowSearchPopup(false)} />
    </>
  );
}
