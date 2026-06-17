import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import Logo from "./Logo";

const NAV_ITEMS = [
  { to: "/", label: "Home", testid: "nav-home" },
  { to: "/about", label: "About Us", testid: "nav-about" },
  { to: "/services", label: "Services", testid: "nav-services" },
  { to: "/community", label: "Leadership & Community", testid: "nav-community" },
  { to: "/careers", label: "Careers", testid: "nav-careers" },
  { to: "/gallery", label: "Gallery", testid: "nav-gallery" },
  { to: "/strategic-plan", label: "Strategic Plan", testid: "nav-strategic" },
  { to: "/contact", label: "Contact", testid: "nav-contact" },
];

export const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white" data-testid="layout-root">
      {/* Top bar */}
      <div className="bg-[#000] text-white text-xs" data-testid="top-bar">
        <div className="tlb-container py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-5 font-sub">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#81C784]" /> Hamilton, Ontario
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#81C784]" /> (905) 555-0184
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#81C784]" /> hello@thelawnbarber.ca
            </span>
          </div>
          <div className="hidden sm:block font-sub uppercase tracking-widest text-[10px] text-[#81C784]">
            Mon–Sat · 7AM–7PM
          </div>
        </div>
      </div>

      {/* Header */}
      <header
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#E5E7EB]"
        data-testid="site-header"
      >
        <div className="tlb-container flex items-center justify-between h-20">
          <Link to="/" data-testid="header-logo-link">
            <Logo />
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
                      ? "text-[#2E7D32] border-b-2 border-[#2E7D32]"
                      : "text-black hover:text-[#2E7D32]"
                  }`
                }
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden xl:block">
            <Link to="/contact" className="tlb-btn-primary" data-testid="header-cta">
              Free Quote
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            className="xl:hidden p-2 text-black"
            onClick={() => setMobileOpen((v) => !v)}
            data-testid="mobile-menu-toggle"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="xl:hidden border-t border-[#E5E7EB] bg-white" data-testid="mobile-nav">
            <div className="tlb-container py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  data-testid={`mobile-${item.testid}`}
                  className={({ isActive }) =>
                    `py-3 px-2 font-sub text-sm uppercase tracking-wider border-l-4 ${
                      isActive
                        ? "border-[#2E7D32] text-[#2E7D32] bg-[#F6F8F5]"
                        : "border-transparent text-black hover:text-[#2E7D32]"
                    }`
                  }
                  end={item.to === "/"}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="tlb-btn-primary mt-3 w-full"
                data-testid="mobile-cta"
              >
                Free Quote
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1" data-testid="main-content">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#2E7D32] text-white mt-0" data-testid="site-footer">
        <div className="tlb-container py-16 grid md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="bg-white p-3 inline-block">
              <Logo />
            </div>
            <p className="mt-5 font-body text-sm leading-relaxed text-white/85 max-w-xs">
              Professional lawn care and landscaping with a commitment to greener communities in
              Hamilton, Ontario.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" aria-label="Facebook" className="p-2 border border-white/30 hover:bg-white hover:text-[#2E7D32] transition" data-testid="social-facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Instagram" className="p-2 border border-white/30 hover:bg-white hover:text-[#2E7D32] transition" data-testid="social-instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="p-2 border border-white/30 hover:bg-white hover:text-[#2E7D32] transition" data-testid="social-linkedin">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase text-sm tracking-widest mb-4">
              Explore
            </h4>
            <ul className="space-y-2 font-body text-sm text-white/85">
              {NAV_ITEMS.slice(0, 4).map((i) => (
                <li key={i.to}>
                  <Link to={i.to} className="hover:text-[#81C784] transition" data-testid={`footer-${i.testid}`}>
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase text-sm tracking-widest mb-4">
              Company
            </h4>
            <ul className="space-y-2 font-body text-sm text-white/85">
              {NAV_ITEMS.slice(4).map((i) => (
                <li key={i.to}>
                  <Link to={i.to} className="hover:text-[#81C784] transition" data-testid={`footer-${i.testid}`}>
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase text-sm tracking-widest mb-4">
              Contact
            </h4>
            <ul className="space-y-3 font-body text-sm text-white/85">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-[#81C784]" />
                184 King Street East,<br />Hamilton, ON L8N 1B2
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#81C784]" /> (905) 555-0184
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#81C784]" /> hello@thelawnbarber.ca
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="tlb-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-body text-white/70">
            <span>© {new Date().getFullYear()} The Lawn Barber. All rights reserved.</span>
            <span className="uppercase tracking-widest text-[#81C784]">
              Where Every Lawn Gets a Fresh Cut
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
