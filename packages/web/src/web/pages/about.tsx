import { ArrowRight, Store } from 'lucide-react';
import { Link } from 'wouter';

export default function About() {
  return (
    <>
      <section className="page-intro"><div className="wrap"><div className="eyebrow">ABOUT MOUNOON</div><h1>Built to simplify<br />restaurant service</h1><p>Mounoon brings everyday restaurant operations into one clear, easy-to-use place.</p></div></section>
      <section className="section about"><div className="wrap about-grid">
        <article className="about-card" data-reveal><span className="feature-icon"><Store size={18} /></span><h2>One place for daily work</h2><p>Manage menus, payments, tables, and sales without switching between separate tools.</p></article>
        <article className="about-card" data-reveal><h2>Clear for staff</h2><p>The interface is designed around simple actions, so teams can get to work quickly.</p></article>
        <article className="about-card" data-reveal><h2>Helpful for guests</h2><p>QR menus and payment links make it easy for guests to browse and pay from their phones.</p></article>
      </div></section>
      <section className="product"><div className="wrap"><div className="product-inner" data-reveal><div><div className="eyebrow">GET STARTED</div><h2>See mounoon in action</h2><p>Choose a plan and start managing your restaurant.</p></div><Link href="/pricing" className="btn btn-orange">View pricing <ArrowRight size={17} /></Link></div></div></section>
    </>
  );
}
