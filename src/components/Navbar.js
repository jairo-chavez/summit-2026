"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Inicio", href: "/" },
  { label: "Agenda", href: "/agenda" },
  { label: "Speakers", href: "/speakers" },
];

const competencias = [
  { label: "Business Game", href: "/business" },
  { label: "Ring de Startups", href: "/ring" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const pathname = usePathname();
  // Paleta según la ruta
  const isBusinessGame = pathname === "/business" || pathname.startsWith("/business/");
  // Aquí después agregaremos isRingStartups
  const isRingStartups = pathname === "/ring" || pathname.startsWith("/ring/");

  const theme = isBusinessGame
    ? {
      navBg: "bg-[#04B2D9]/95",
      accent: "text-[#F2E205]",
      accentHover: "hover:text-[#F2E205]",
      line: "bg-[#F2E205]",
      cta: "bg-[#F2E205] hover:bg-[#F2CB05] text-[#0D0D0D]",
      dropdownBg: "bg-[#04B2D9]/98",
      dropdownBorder: "border-white/10",
      mobileMenuBg: "bg-[#04B2D9]/98",
    }
    : isRingStartups
      ? {
        navBg: "bg-[#211547]/95",
        accentHover: "hover:text-white",
        line: "bg-white",
        cta: "bg-white hover:bg-white/90 text-[#211547]",
        dropdownBg: "bg-[#211547]/98",
        dropdownBorder: "border-white/10",
        mobileMenuBg: "bg-[#211547]/98",
      }
      : {
        navBg: "bg-[#3B2E8C]/95",
        accent: "text-[#D98E04]",
        accentHover: "hover:text-[#D98E04]",
        line: "bg-[#D98E04]",
        cta: "bg-[#D98E04] hover:bg-[#F2AE30] text-white",
        dropdownBg: "bg-[#3B2E8C]/98",
        dropdownBorder: "border-white/10",
        mobileMenuBg: "bg-[#3B2E8C]/98",
      };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
        ? `${theme.navBg} backdrop-blur-md shadow-lg shadow-black/20`
        : isBusinessGame
          ? "bg-[#04B2D9]/10"
          : isRingStartups
            ? "bg-[#211547]/10"
            : "bg-transparent"

        }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-16 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/">
          <Image
            src="/logo-summit.png"
            alt="Startup Summit"
            width={140}
            height={40}
            style={{ width: "140px", height: "auto" }}
            className="object-contain"
            priority
          />
        </Link>

        {/* Links - Desktop */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-white/80 ${theme.accentHover} text-sm font-medium transition-colors duration-300 relative group`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-[2px] ${theme.line} group-hover:w-full transition-all duration-300`} />
              </Link>
            </li>
          ))}

          {/* Dropdown Competencias */}
          <li
            ref={dropdownRef}
            className="relative after:absolute after:top-full after:left-0 after:w-full after:h-3"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button className={`flex items-center gap-1.5 text-white/80 ${theme.accentHover} text-sm font-medium transition-colors duration-300`}>
              Competencias
              <svg
                className={`w-3 h-3 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className={`absolute top-full mt-3 left-0 w-52 ${theme.dropdownBg} backdrop-blur-md border ${theme.dropdownBorder} rounded-xl overflow-hidden shadow-xl shadow-black/30`}
                >
                  {competencias.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className={`flex items-center gap-2 px-4 py-3 text-sm text-white/70 ${theme.accentHover} hover:bg-white/5 transition-all duration-200 border-b border-white/5 last:border-0`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        </ul>

        {/* CTA - Desktop */}
        <Link
          href="/registro"
          className={`hidden md:inline-flex px-5 py-2 ${theme.cta} text-sm font-semibold rounded-md transition-colors duration-300`}
        >
          Regístrate
        </Link>

        {/* Hamburger - Mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden ${theme.mobileMenuBg} backdrop-blur-md border-t border-white/10`}
          >
            <ul className="flex flex-col px-6 py-4 gap-4 list-none">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`text-white/80 ${theme.accentHover} text-sm font-medium transition-colors duration-300`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              {/* Competencias mobile */}
              <li>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`flex items-center gap-2 text-white/80 ${theme.accentHover} text-sm font-medium transition-colors duration-300 w-full`}
                >
                  Competencias
                  <svg
                    className={`w-3 h-3 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-2 pl-3 border-l border-white/10 mt-2 overflow-hidden list-none"
                    >
                      {competencias.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className={`text-white/70 ${theme.accentHover} text-sm transition-colors duration-300`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <Link
                  href="/registro"
                  onClick={() => setMenuOpen(false)}
                  className={`inline-flex px-5 py-2 ${theme.cta} text-sm font-semibold rounded-md transition-colors duration-300`}
                >
                  Regístrate
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;