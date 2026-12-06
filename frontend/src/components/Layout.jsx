import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Phone, Mail, MapPin, Instagram } from "lucide-react";
import Logo from "./Logo";
import { QUOTE_MAILTO } from "../lib/contact";
import { useSmoothScroll } from "../hooks/useSmoothScroll";

const NAV_ITEMS = [
  { to: "/", label: "Home", testid: "nav-home" },
  { to: "/about", label: "About Us", testid: "nav-about" },
  { to: "/services", label: "Services", testid: "nav-services" },
  { to: "/gallery", label: "Gallery", testid: "nav-gallery" },
  { to: "/strategic-plan", label: "Where we're headed", testid: "nav-strategic" },
  { to: "/careers", label: "Careers", testid: "nav-careers" },
  { to: "/contact", label: "Contact", testid: "nav-contact" },
];

export const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  useSmoothScroll();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.3 });

  useEffect(() => {
    setMobileOpen(false);
    const id = location.hash ? decodeURIComponent(location.hash.slice(1)) : "";
    if (!id) {
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
      return;
    }
    // Links like /services#hardscaping: wait for the page to render, then
    // land on the section, clear of the sticky header.
    let tries = 0;
    let timer;
    const seek = () => {
      const el = document.getElementById(id);
      if (!el) {
        if (tries++ < 20) timer = setTimeout(seek, 50);
        return;
      }
      const y = el.getBoundingClientRect().top + window.scrollY - 96;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
      else window.scrollTo(0, y);
    };
    seek();
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", mobileOpen);
  }, [mobileOpen]);

  return (
    <div className="min-h-screen flex flex-col" data-testid="layout-root">
      {/* Top bar (dark ground) */}
      <div className="bg-[#1F2E16] text-white text-xs on-dark" data-testid="top-bar">
        <div className="tlb-container h-9 flex items-center justify-between gap-4 overflow-hidden">
          <div className="flex items-center gap-5 font-sub whitespace-nowrap">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#B3C97F]" /> All over Toronto
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#B3C97F]" />
              <a href="tel:+14379228301" className="hover:underline">(437) 922-8301</a>
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#B3C97F]" />
              <a href="mailto:blandilandscaping@gmail.com" className="hover:underline">blandilandscaping@gmail.com</a>
            </span>
          </div>
          <a
            href="https://www.instagram.com/blandi_land"
            target="_blank"
            rel="me noopener"
            aria-label="Blandi Land on Instagram (@blandi_land)"
            className="hidden sm:flex items-center gap-1.5 font-sub uppercase tracking-widest text-[10px] text-[#B3C97F] hover:text-white whitespace-nowrap"
            data-testid="top-instagram"
          >
            <Instagram className="w-3.5 h-3.5" /> @blandi_land
          </a>
        </div>
      </div>

      {/* Header (light ground for logo) */}
      <header
        className="sticky top-0 z-50 bg-[#FCFCFA]/85 backdrop-blur-xl border-b border-[#E2E4DD]"
        data-testid="site-header"
      >
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#476932]"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
        <div className="tlb-container flex items-center justify-between h-20">
          <Link to="/" data-testid="header-logo-link" aria-label="Blandi Land — home">
            <Logo variant="header" className="h-14 w-auto" />
          </Link>

          <nav className="hidden xl:flex items-center gap-7" data-testid="desktop-nav">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                data-testid={item.testid}
                className={({ isActive }) =>
                  `tlb-link relative pb-1 ${
                    isActive
                      ? "text-[#476932] border-b-2 border-[#476932]"
                      : "text-[#242823] hover:text-[#476932]"
                  }`
                }
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden xl:block">
            <a href={QUOTE_MAILTO} className="tlb-btn-primary" data-testid="header-cta">
              Email Us
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="xl:hidden p-2 text-[#242823]"
            onClick={() => setMobileOpen((v) => !v)}
            data-testid="mobile-menu-toggle"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="xl:hidden border-t border-[#E2E4DD] bg-[#FCFCFA]" data-testid="mobile-nav">
            <div className="tlb-container py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  data-testid={`mobile-${item.testid}`}
                  className={({ isActive }) =>
                    `py-3 px-2 font-sub text-sm uppercase tracking-wider border-l-4 ${
                      isActive
                        ? "border-[#476932] text-[#476932] bg-[#F1F2ED]"
                        : "border-transparent text-[#242823] hover:text-[#476932]"
                    }`
                  }
                  end={item.to === "/"}
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href={QUOTE_MAILTO}
                className="tlb-btn-primary mt-3 w-full"
                data-testid="mobile-cta"
              >
                Email Us
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1" data-testid="main-content">
        {children}
      </main>

      {/* Footer (dark ground). Logo sits on a white plate — the wordmark is
          #242823 and would disappear on dark. Do not invert or recolour. */}
      <footer className="bg-[#1F2E16] text-white on-dark mt-0" data-testid="site-footer">
        <div className="tlb-container py-16 grid md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="bg-[#FCFCFA] p-4 inline-block">
              <Logo variant="footer" />
            </div>
            <p className="mt-5 font-body text-sm leading-relaxed text-white/90 max-w-xs">
              Started in Etobicoke. Landscape design and maintenance all over Toronto and beyond.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.instagram.com/blandi_land"
                target="_blank"
                rel="me noopener"
                aria-label="Blandi Land on Instagram (@blandi_land)"
                className="p-2 border border-white/40 hover:bg-[#FCFCFA] hover:text-[#1F2E16] transition-colors"
                data-testid="social-instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase text-sm tracking-widest mb-4">Explore</h4>
            <ul className="space-y-2 font-body text-sm text-white/90">
              {NAV_ITEMS.slice(0, 3).map((i) => (
                <li key={i.to}>
                  <Link to={i.to} className="hover:text-[#B3C97F] transition-colors" data-testid={`footer-${i.testid}`}>
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase text-sm tracking-widest mb-4">Company</h4>
            <ul className="space-y-2 font-body text-sm text-white/90">
              {NAV_ITEMS.slice(3).map((i) => (
                <li key={i.to}>
                  <Link to={i.to} className="hover:text-[#B3C97F] transition-colors" data-testid={`footer-${i.testid}`}>
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase text-sm tracking-widest mb-4">Contact</h4>
            <ul className="space-y-3 font-body text-sm text-white/90">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-[#B3C97F]" />
                Toronto, ON
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#B3C97F]" />
                <a href="tel:+14379228301" className="hover:text-[#B3C97F]">(437) 922-8301</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#B3C97F]" />
                <a href="mailto:blandilandscaping@gmail.com" className="hover:text-[#B3C97F] break-all">blandilandscaping@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-[#B3C97F]" />
                <a href="https://www.instagram.com/blandi_land" target="_blank" rel="me noopener" aria-label="Blandi Land on Instagram (@blandi_land)" className="hover:text-[#B3C97F]">@blandi_land</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="tlb-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-body text-white/80">
            <span>© {new Date().getFullYear()} Blandi Land. All rights reserved.</span>
            <span className="uppercase tracking-widest text-[#B3C97F]">Landscape Design &amp; Maintenance · All over Toronto</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
