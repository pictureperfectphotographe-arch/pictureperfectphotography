"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isHome = pathname === "/";
  // On the homepage, header starts transparent over the fullscreen hero and transitions on scroll
  const isTransparent = isHome && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change during render
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
  }

  // Lock background page scroll while mobile menu is open and handle Escape / desktop resize
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        className={`${
          isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
        } ${mobileMenuOpen ? "z-[110] md:z-50" : "z-50"} w-full transition-colors duration-300 ${
          mobileMenuOpen
            ? isTransparent
              ? "bg-[#FAF9F6] md:bg-transparent py-4 text-[#171717] md:text-white border-b border-[#D8D2CA] md:border-transparent"
              : scrolled
              ? "bg-[#FAF9F6] md:bg-[#FAF9F6]/95 md:backdrop-blur-md shadow-xs py-2.5 border-b border-[#D8D2CA] text-[#171717]"
              : "bg-[#FAF9F6] py-4 border-b border-[#D8D2CA] text-[#171717]"
            : isTransparent
            ? "bg-transparent py-4 text-white border-b border-transparent"
            : scrolled
            ? "bg-[#FAF9F6]/95 backdrop-blur-md shadow-xs py-2.5 border-b border-[#D8D2CA] text-[#171717]"
            : "bg-[#FAF9F6] py-4 border-b border-[#D8D2CA] text-[#171717]"
        }`}
      >
        <div className="max-w-[1480px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" onClick={closeMobileMenu} className="group flex items-center py-0.5">
            <Image
              src={
                isTransparent && !mobileMenuOpen
                  ? "/logo/PP-Logo-White-trimmed.png"
                  : "/logo/PP-Logo-Black-trimmed.png"
              }
              alt="Picture Perfect Photography"
              width={160}
              height={52}
              priority
              className="h-10 md:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-102"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center space-x-7 lg:space-x-9 text-[12px] lg:text-[13px] font-medium tracking-[0.14em] font-body"
            aria-label="Main Navigation"
          >
            {siteConfig.navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`group relative py-1 transition-colors duration-200 focus-visible:outline-hidden ${
                    isTransparent
                      ? isActive
                        ? "text-white font-semibold"
                        : "text-white/85 hover:text-white focus-visible:text-white"
                      : isActive
                      ? "text-[#171717] font-semibold"
                      : "text-[#777777] hover:text-[#171717] focus-visible:text-[#171717]"
                  }`}
                >
                  <span className="relative inline-block">
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="absolute top-[calc(100%+5px)] left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none"
                    >
                      <span
                        className={`w-[4px] h-[4px] rounded-full transition-opacity duration-[250ms] ease-out motion-reduce:transition-none ${
                          isTransparent ? "bg-white" : "bg-[#171717]"
                        } ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                        }`}
                      />
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/contact"
              className={`inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full border text-[12px] font-medium tracking-[0.1em] uppercase transition-all duration-300 ${
                isTransparent
                  ? "border-white text-white hover:bg-white hover:text-[#171717]"
                  : "border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-white"
              }`}
            >
              <span>GET A QUOTE</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`md:hidden p-2 focus:outline-hidden focus-visible:ring-1 focus-visible:ring-current transition-colors ${
              mobileMenuOpen
                ? "text-[#171717]"
                : isTransparent
                ? "text-white"
                : "text-[#171717]"
            }`}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay — rendered outside <header> so backdrop-blur never traps fixed positioning */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen ? true : undefined}
        className={`fixed inset-0 z-[100] h-[100dvh] w-full bg-[#FAF9F6] text-[#171717] md:hidden flex flex-col justify-between overflow-y-auto overscroll-contain pt-24 pb-8 px-6 transition-[transform,visibility] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          mobileMenuOpen
            ? "translate-y-0 visible pointer-events-auto"
            : "-translate-y-full invisible pointer-events-none"
        }`}
      >
        <nav className="flex flex-col space-y-5 text-left pt-2" aria-label="Mobile Navigation Links">
          {siteConfig.navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMobileMenu}
              className={`font-body text-[22px] tracking-[0.12em] uppercase ${
                pathname === item.href
                  ? "text-[#171717] font-semibold"
                  : "text-[#777777] font-medium hover:text-[#171717]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="pt-8 mt-8 border-t border-[#D8D2CA] space-y-4">
          <Link
            href="/contact"
            onClick={closeMobileMenu}
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#171717] text-white text-[13px] font-medium tracking-wider uppercase rounded-sm"
          >
            <span>GET A QUOTE</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <a
            href={siteConfig.contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobileMenu}
            className="w-full flex items-center justify-center gap-2 py-3.5 border border-[#171717] text-[#171717] text-[13px] font-medium tracking-wider uppercase rounded-sm hover:bg-[#FAF9F6]"
          >
            <Phone className="w-4 h-4" />
            <span>CHAT ON WHATSAPP</span>
          </a>

          <div className="text-center text-[12px] text-[#777777] pt-2">
            Manikonda, Hyderabad • Pan-India Coverage
          </div>
        </div>
      </div>
    </>
  );
}
