import { ArrowDown, ArrowRight, CalendarDays } from 'lucide-react';
import { Link } from 'wouter';
import { ProductStage } from '../components/product-visuals';
import { FAQSection, FeaturesSection, HowItWorksSection, PricingSection, ProductSection } from '../components/site-sections';

export default function Landing() {
  return (
    <>
      <section className="hero"><div className="wrap hero-inner">
        <div className="hero-copy">
          <h1><span className="hero-accent-red">R</span>estaurant management<br className="hero-break" /> made <span className="hero-accent-green">s</span>imple<span className="hero-accent-yellow">.</span></h1>
          <p>Manage your QR menu, payments, sales and tables in one place, so your team can focus on serving guests.</p>
          <div className="hero-actions"><Link href="/pricing" className="btn btn-orange">Try it free for a week <ArrowRight size={18} /></Link><Link href="/features" className="btn btn-outline">Explore features <ArrowDown size={16} /></Link></div>
          <div className="hero-note"><CalendarDays size={15} /> 7-day free demo</div>
        </div>
        <ProductStage />
      </div></section>
      <FeaturesSection />
      <HowItWorksSection />
      <PricingSection />
      <FAQSection />
      <ProductSection />
    </>
  );
}
