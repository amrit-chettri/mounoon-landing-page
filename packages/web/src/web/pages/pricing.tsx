import { ArrowRight, Check } from 'lucide-react';
import { productUrl } from '../site-content';

const paidFeatures = ['Restaurant admin panel', 'Your own restaurant menu QR', 'Dedicated restaurant payment QR', 'Daily, weekly and monthly sales records', 'Multiple admin panels'];
const plans = [
  { name: 'Demo', note: 'Try it for a week.', price: '₹0', interval: '/ 1 week', billed: 'One week free', features: ['7 days to explore mounoon'], cta: 'Start free demo', primary: false },
  { name: 'Monthly', note: 'Pay one month at a time.', price: '₹3,500', interval: '/ month', billed: 'Billed monthly', features: paidFeatures, cta: 'Choose monthly', primary: false },
  { name: 'Yearly', note: 'The same tools at a lower rate.', price: '₹3,099', interval: '/ month', billed: '₹37,188 billed once per year', features: paidFeatures, cta: 'Choose yearly', primary: true },
];

export default function Pricing() {
  return (
    <>
      <section className="page-intro"><div className="wrap"><div className="eyebrow">PRICING</div><h1>Plans and pricing</h1><p>Try it free for a week, then choose monthly or yearly billing.</p></div></section>
      <section className="section pricing" id="pricing" tabIndex={-1}><div className="wrap">
        <div className="price-grid">{plans.map(plan => <div className="card-stack" data-reveal key={plan.name}><article className={`plan ${plan.primary ? 'plan-primary' : ''}`}>
          <div className="plan-name"><h3>{plan.name}</h3>{plan.primary && <span>Save ₹4,812 / year</span>}</div><p>{plan.note}</p>
          <div className="price"><strong>{plan.price}</strong><span>{plan.interval}</span></div><p className="billing">{plan.billed}</p>
          <ul>{plan.features.map(f => <li key={f}><Check size={16} /> {f}</li>)}</ul>
          <a href={productUrl.trim()} target="_blank" rel="noopener noreferrer" className={`btn ${plan.primary ? 'btn-orange' : 'btn-outline'}`}>{plan.cta} <ArrowRight size={16} /></a>
        </article></div>)}</div>
      </div></section>
    </>
  );
}
