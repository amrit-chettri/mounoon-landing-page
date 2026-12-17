import { ArrowRight, ArrowUpRight, Check, ChevronDown, CirclePlay, ClipboardList, CreditCard, Grid2X2, QrCode, SlidersHorizontal } from 'lucide-react';
import { EditorVisual, FloorVisual, MenuVisual, PayVisual, SalesVisual } from './product-visuals';
import { faqs, productUrl } from '../site-content';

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

export function FeaturesSection() {
  return (
    <section className="section features" id="features" tabIndex={-1}><div className="wrap">
      <div className="section-head center" data-reveal><div className="eyebrow">FEATURES</div><h2>Tools for every shift</h2><p>From the first menu scan to the last sale of the day.</p></div>
      <div className="feature-grid">{features.map(({ name, text, icon: Icon, visual: Visual }) => (
        <div className="card-stack feature-slot" data-reveal key={name}>
          <article className="feature-card"><Visual /><div className="feature-copy"><span className="feature-icon"><Icon size={18} strokeWidth={1.9} /></span><h3>{name}</h3><p>{text}</p></div></article>
        </div>
      ))}</div>
    </div></section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="flow" id="how-it-works" tabIndex={-1}><div className="wrap flow-inner">
      <div data-reveal><div className="eyebrow">HOW IT WORKS</div><h2>From setup to service</h2></div>
      <ol>{steps.map(([label, desc], i) => <li data-reveal key={label}><span className="step">0{i + 1}</span><div><h3>{label}</h3><p>{desc}</p></div></li>)}</ol>
    </div></section>
  );
}

export function PricingSection() {
  return (
    <section className="section pricing" id="pricing" tabIndex={-1}><div className="wrap">
      <div className="section-head center" data-reveal><div className="eyebrow">PRICING</div><h2>Plans and pricing</h2><p>Try it free for a week, then choose monthly or yearly billing.</p></div>
      <div className="price-grid">{plans.map(plan => (
        <div className="card-stack" data-reveal key={plan.name}><article className={`plan ${plan.primary ? 'plan-primary' : ''}`}>
          <div className="plan-name"><h3>{plan.name}</h3>{plan.primary && <span>Save ₹4,812 / year</span>}</div><p>{plan.note}</p>
          <div className="price"><strong>{plan.price}</strong><span>{plan.interval}</span></div><p className="billing">{plan.billed}</p>
          <ul>{plan.features.map(f => <li key={f}><Check size={16} /> {f}</li>)}</ul>
          <a href={productUrl.trim()} target="_blank" rel="noopener noreferrer" className={`btn ${plan.primary ? 'btn-orange' : 'btn-outline'}`}>{plan.cta} <ArrowRight size={16} /></a>
        </article></div>
      ))}</div>
    </div></section>
  );
}

export function FAQSection() {
  return (
    <section className="section faq" id="faq" tabIndex={-1}><div className="wrap faq-inner">
      <div className="section-head" data-reveal><div className="eyebrow">FAQ</div><h2>Frequently asked<br className="desktop-only" /> questions</h2></div>
      <div className="faq-list" data-reveal>{faqs.map(({ question, answer }, i) => (
        <details name="faq" key={question}><summary><span><small>0{i + 1}</small>{question}</span><ChevronDown size={18} /></summary><div className="faq-answer">{answer}</div></details>
      ))}</div>
    </div></section>
  );
}

export function ProductSection() {
  return (
    <section className="product" id="product" tabIndex={-1}><div className="wrap"><div className="product-inner" data-reveal><div><div className="eyebrow">THE PRODUCT</div><h2>Take a look inside mounoon</h2><p>Open the product to try the restaurant tools for yourself.</p></div>{productUrl.trim() ? <a href={productUrl.trim()} target="_blank" rel="noopener noreferrer" className="btn btn-orange"><CirclePlay size={18} /> Open mounoon <ArrowUpRight size={17} /></a> : <span className="btn btn-orange product-placeholder" aria-disabled="true"><CirclePlay size={18} /> Open mounoon <ArrowUpRight size={17} /></span>}</div></div></section>
  );
}
