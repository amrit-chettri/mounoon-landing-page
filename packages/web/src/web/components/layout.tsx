import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Brand } from "./product-visuals";
import { useLandingMotion } from "../hooks/use-landing-motion";
import { productUrl } from "../site-content";

const navItems = [
  ["Features", "/features"],
  ["How it works", "/how-it-works"],
  ["Pricing", "/pricing"],
  ["FAQ", "/faq"],
] as const;

const pageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Mounoon | Restaurant Management, QR Menus & Sales",
    description: "Manage QR digital menus, QR payments, menu updates, tables, and sales records with mounoon.",
  },
  "/features": {
    title: "Features | Mounoon Restaurant Management",
    description: "Explore mounoon's QR menu, QR payments, sales records, menu customization, and table management features.",
  },
  "/how-it-works": {
    title: "How It Works | Mounoon",
    description: "Set up your restaurant, put out QR codes, and review sales with mounoon.",
  },
  "/pricing": {
    title: "Pricing | Mounoon",
    description: "Try mounoon free for a week or choose monthly and yearly restaurant management plans.",
  },
  "/faq": {
    title: "FAQ | Mounoon",
    description: "Answers to common questions about mounoon restaurant management software.",
  },
  "/about": {
    title: "About | Mounoon",
    description: "Learn how mounoon helps restaurants simplify daily service with digital menus and sales tools.",
  },
  "/contact": {
    title: "Contact | Mounoon",
    description: "Contact the mounoon team by WhatsApp or email.",
  },
};

function NavLink({ href, label, onNavigate }: { href: string; label: string; onNavigate?: () => void }) {
  const [location] = useLocation();
  const active = location === href;
  return (
    <Link
      href={href}
      className={active ? "nav-link active" : "nav-link"}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
    >
      {label}
    </Link>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  useLandingMotion();
  const [location] = useLocation();
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    setMobileNav(false);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const meta = pageMeta[location] ?? pageMeta["/"];
    document.title = meta.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    description?.setAttribute("content", meta.description);
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute("href", `https://mounoon.com${location === "/" ? "/" : location}`);

    const revealFrame = window.requestAnimationFrame(() => {
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        element.setAttribute("data-revealed", "");
      });
    });

    return () => window.cancelAnimationFrame(revealFrame);
  }, [location]);

  const closeMobileNav = () => setMobileNav(false);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header" id="top" tabIndex={-1}>
        <div className="wrap header-inner">
          <Link href="/" aria-label="mounoon home" onClick={closeMobileNav}><Brand /></Link>
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileNav((open) => !open)}
            aria-label={mobileNav ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileNav}
            aria-controls="site-nav"
          >
            {mobileNav ? <X size={23} /> : (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 6.5h16M4 12h11M4 17.5h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
          <nav id="site-nav" className={mobileNav ? "navbar is-open" : "navbar"} aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <NavLink key={href} href={href} label={label} onNavigate={closeMobileNav} />
            ))}
            <details className="contact-menu">
              <summary className={location === "/contact" ? "active" : undefined}>Contact us <ChevronDown size={14} /></summary>
              <div className="contact-dropdown">
                <Link href="/contact" onClick={closeMobileNav}>Contact page</Link>
                <a href="https://wa.me/9779814460508" target="_blank" rel="noopener noreferrer" onClick={closeMobileNav}><FaWhatsapp className="whatsapp-icon" size={16} aria-hidden="true" />WhatsApp</a>
                <a href="mailto:amrit.git.np@gmail.com" onClick={closeMobileNav}>
                  <svg className="gmail-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7v11" stroke="#4285F4" strokeWidth="2.5" strokeLinecap="round" /><path d="m4 7 8 6 8-6" stroke="#EA4335" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 7v11" stroke="#34A853" strokeWidth="2.5" strokeLinecap="round" /><path d="M4 18h16" stroke="#FBBC04" strokeWidth="2.5" strokeLinecap="round" /></svg>Gmail
                </a>
              </div>
            </details>
            <a className="mobile-product" href={productUrl.trim()} onClick={closeMobileNav}>Open product <ArrowUpRight size={15} /></a>
          </nav>
          <div className="header-actions">
            <a href={productUrl.trim()} target="_blank" rel="noopener noreferrer">Open product <ArrowUpRight size={14} /></a>
            <Link href="/pricing" className="btn btn-orange btn-sm">Try free <ArrowRight size={15} /></Link>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="route-page">
        {children}
      </main>

      <footer>
        <div className="wrap footer-main">
          <Link href="/" aria-label="mounoon home"><Brand /></Link>
          <nav aria-label="Footer navigation">
            {navItems.map(([label, href]) => <NavLink key={href} href={href} label={label} />)}
            <NavLink href="/contact" label="Contact us" />
            <a href={productUrl.trim()} target="_blank" rel="noopener noreferrer">Product <ArrowUpRight size={13} /></a>
          </nav>
        </div>
        <div className="wrap footer-bottom">© {new Date().getFullYear()} mounoon</div>
      </footer>
    </>
  );
}
