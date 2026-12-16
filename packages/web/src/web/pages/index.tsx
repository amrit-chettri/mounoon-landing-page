import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, CirclePlay, ClipboardList, CreditCard, Grid2X2, Menu, QrCode, SlidersHorizontal, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useState } from 'react';
import { Brand, EditorVisual, FloorVisual, MenuVisual, PayVisual, ProductStage, SalesVisual } from '../components/product-visuals';
import { faqs, productUrl } from '../site-content';
import { useLandingMotion } from '../hooks/use-landing-motion';

const nav = [['Features', '#features'], ['How it works', '#how-it-works'], ['Pricing', '#pricing'], ['FAQ', '#faq']] as const;
const features = [
  { name: 'QR digital menu', text: 'Give guests a QR code they can scan to browse your menu on their phones.', icon: QrCode, visual: MenuVisual },
  { name: 'QR payments', text: 'Give guests a dedicated payment QR code for your restaurant.', icon: CreditCard, visual: PayVisual },
  { name: 'Detailed sales records', text: 'See each sale and review your totals by day, week or month.', icon: ClipboardList, visual: SalesVisual },
  { name: 'Menu customization & pricing', text: 'Add items, organize your menu and set or update prices from your admin panel.', icon: SlidersHorizontal, visual: EditorVisual },
  { name: 'Table management', text: 'Set up your tables and see which are available or occupied.', icon: Grid2X2, visual: FloorVisual },
];
const steps = [
  ['Set up your restaurant', 'Add your menu, prices and tables.'],
  ['Put your QR codes out', 'Let guests scan to see the menu or pay.'],
  ['Review your sales', 'See the details of each sale in your admin panel.'],
];
const paidFeatures = ['Restaurant admin panel', 'Your own restaurant menu QR', 'Dedicated restaurant payment QR', 'Daily, weekly and monthly sales records', 'Multiple admin panels'];
const plans = [
  { name: 'Demo', note: 'Try it for a week.', price: '₹0', interval: '/ 1 week', billed: 'One week free', features: ['7 days to explore mounoon'], cta: 'Start free demo', primary: false },
  { name: 'Monthly', note: 'Pay one month at a time.', price: '₹3,500', interval: '/ month', billed: 'Billed monthly', features: paidFeatures, cta: 'Choose monthly', primary: false },
  { name: 'Yearly', note: 'The same tools at a lower rate.', price: '₹3,099', interval: '/ month', billed: '₹37,188 billed once per year', features: paidFeatures, cta: 'Choose yearly', primary: true },
];
const productDestination = productUrl.trim() || '#product';

export default function Landing() {
  useLandingMotion();
  const [mobileNav, setMobileNav] = useState(false);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header" id="top" tabIndex={-1}><div className="wrap header-inner">
      <a href="#top" aria-label="mounoon home"><Brand /></a>
      <button type="button" className="mobile-toggle" onClick={() => setMobileNav(!mobileNav)} aria-label={mobileNav ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileNav} aria-controls="site-nav">{mobileNav ? <X size={23} /> : <Menu size={23} />}</button>
      <nav id="site-nav" className={mobileNav ? 'navbar is-open' : 'navbar'} aria-label="Main navigation">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMobileNav(false)}>{label}</a>)}<details className="contact-menu"><summary>Contact us <ChevronDown size={14} /></summary><div className="contact-dropdown"><a href="https://wa.me/9779814460508" target="_blank" rel="noopener noreferrer" onClick={() => setMobileNav(false)}><FaWhatsapp className="whatsapp-icon" size={16} aria-hidden="true" />WhatsApp</a><a href="mailto:amrit.git.np@gmail.com" onClick={() => setMobileNav(false)}><svg className="gmail-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7v11" stroke="#4285F4" strokeWidth="2.5" strokeLinecap="round" /><path d="m4 7 8 6 8-6" stroke="#EA4335" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 7v11" stroke="#34A853" strokeWidth="2.5" strokeLinecap="round" /><path d="M4 18h16" stroke="#FBBC04" strokeWidth="2.5" strokeLinecap="round" /></svg>Gmail</a></div></details><a className="mobile-product" href={productDestination} onClick={() => setMobileNav(false)}>Open product <ArrowUpRight size={15} /></a></nav>
      <div className="header-actions"><a href={productDestination}>Open product <ArrowUpRight size={14} /></a><a className="btn btn-orange btn-sm" href="#pricing">Try free <ArrowRight size={15} /></a></div>
    </div></header>

    <main id="main" tabIndex={-1}>
      <section className="hero"><div className="wrap hero-inner">
        <div className="hero-copy">
          {/* <div className="eyebrow hero-label"><span /> RESTAURANT MANAGEMENT SOFTWARE</div> */}
          <h1>Restaurant management<br className="hero-break" /> made simple.</h1>
          <p>Manage your QR menu, payments, sales and tables in one place, so your team can focus on serving guests.</p>
          <div className="hero-actions"><a href="#pricing" className="btn btn-orange">Try it free for a week <ArrowRight size={18} /></a><a href="#features" className="btn btn-outline">Explore features <ArrowDown size={16} /></a></div>
          <div className="hero-note"><CalendarDays size={15} /> 7-day free demo</div>
        </div>
        <ProductStage />
      </div></section>

      <section className="section features" id="features" tabIndex={-1}><div className="wrap">
        <div className="section-head center" data-reveal><div className="eyebrow">FEATURES</div><h2>Tools for every shift</h2><p>From the first menu scan to the last sale of the day.</p></div>
        <div className="feature-grid">{features.map(({name,text,icon: Icon,visual: Visual}) => <div className="card-stack feature-slot" data-reveal key={name}><article className="feature-card"><Visual /><div className="feature-copy"><span className="feature-icon"><Icon size={18} strokeWidth={1.9} /></span><h3>{name}</h3><p>{text}</p></div></article></div>)}</div>
      </div></section>

      <section className="flow" id="how-it-works" tabIndex={-1}><div className="wrap flow-inner"><div data-reveal><div className="eyebrow">HOW IT WORKS</div><h2>From setup to service</h2></div><ol>{steps.map(([label, desc], i) => <li data-reveal key={label}><span className="step">0{i+1}</span><div><h3>{label}</h3><p>{desc}</p></div></li>)}</ol></div></section>

      <section className="section pricing" id="pricing" tabIndex={-1}><div className="wrap">
        <div className="section-head center" data-reveal><div className="eyebrow">PRICING</div><h2>Plans and pricing</h2><p>Try it free for a week, then choose monthly or yearly billing.</p></div>
        <div className="price-grid">{plans.map(plan => <div className="card-stack" data-reveal key={plan.name}><article className={`plan ${plan.primary ? 'plan-primary' : ''}`}>
          <div className="plan-name"><h3>{plan.name}</h3>{plan.primary && <span>Save ₹4,812 / year</span>}</div><p>{plan.note}</p>
          <div className="price"><strong>{plan.price}</strong><span>{plan.interval}</span></div><p className="billing">{plan.billed}</p>
          <ul>{plan.features.map(f => <li key={f}><Check size={16} /> {f}</li>)}</ul>
          <a href={productDestination} className={`btn ${plan.primary ? 'btn-orange' : 'btn-outline'}`}>{plan.cta} <ArrowRight size={16} /></a>
        </article></div>)}</div>
      </div></section>

      <section className="section faq" id="faq" tabIndex={-1}><div className="wrap faq-inner">
        <div className="section-head" data-reveal><div className="eyebrow">FAQ</div><h2>Frequently asked<br className="desktop-only" /> questions</h2></div>
        <div className="faq-list" data-reveal>{faqs.map(({question, answer}, i) => <details name="faq" key={question}><summary><span><small>0{i+1}</small>{question}</span><ChevronDown size={18} /></summary><div className="faq-answer">{answer}</div></details>)}</div>
      </div></section>

      <section className="product" id="product" tabIndex={-1}><div className="wrap"><div className="product-inner" data-reveal><div><div className="eyebrow">THE PRODUCT</div><h2>Take a look inside mounoon</h2><p>Open the product to try the restaurant tools for yourself.</p></div>{productUrl.trim() ? <a href={productUrl.trim()} className="btn btn-orange"><CirclePlay size={18} /> Open mounoon <ArrowUpRight size={17} /></a> : <span className="btn btn-orange product-placeholder" aria-disabled="true"><CirclePlay size={18} /> Open mounoon <ArrowUpRight size={17} /></span>}</div></div></section>
    </main>
    <footer><div className="wrap footer-main"><a href="#top" aria-label="mounoon home"><Brand /></a><nav aria-label="Footer navigation">{nav.map(([label,href]) => <a key={href} href={href}>{label}</a>)}<a href={productDestination}>Product <ArrowUpRight size={13} /></a></nav></div><div className="wrap footer-bottom">© {new Date().getFullYear()} mounoon</div></footer>
  </>;
}
