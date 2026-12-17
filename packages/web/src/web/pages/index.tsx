import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, CirclePlay } from 'lucide-react';
import { Link } from 'wouter';
import { ProductStage } from '../components/product-visuals';
import { productUrl } from '../site-content';

const productDestination = productUrl.trim();

export default function Landing() {
  return (
    <>
      <section className="hero"><div className="wrap hero-inner">
        <div className="hero-copy">
          <h1>Restaurant management<br className="hero-break" /> made simple.</h1>
          <p>Manage your QR menu, payments, sales and tables in one place, so your team can focus on serving guests.</p>
          <div className="hero-actions"><Link href="/pricing" className="btn btn-orange">Try it free for a week <ArrowRight size={18} /></Link><Link href="/features" className="btn btn-outline">Explore features <ArrowDown size={16} /></Link></div>
          <div className="hero-note"><CalendarDays size={15} /> 7-day free demo</div>
        </div>
        <ProductStage />
      </div></section>
      <section className="product" id="product" tabIndex={-1}><div className="wrap"><div className="product-inner" data-reveal><div><div className="eyebrow">THE PRODUCT</div><h2>Take a look inside mounoon</h2><p>Open the product to try the restaurant tools for yourself.</p></div>{productDestination ? <a href={productDestination} target="_blank" rel="noopener noreferrer" className="btn btn-orange"><CirclePlay size={18} /> Open mounoon <ArrowUpRight size={17} /></a> : <span className="btn btn-orange product-placeholder" aria-disabled="true"><CirclePlay size={18} /> Open mounoon <ArrowUpRight size={17} /></span>}</div></div></section>
    </>
  );
}
