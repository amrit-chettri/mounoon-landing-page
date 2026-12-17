import { ArrowUpRight, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
  return (
    <>
      <section className="page-intro"><div className="wrap"><div className="eyebrow">CONTACT US</div><h1>Talk with the mounoon team</h1><p>Choose the channel that works best for you.</p></div></section>
      <section className="section contact"><div className="wrap contact-grid">
        <a className="contact-card" href="https://wa.me/9779814460508" target="_blank" rel="noopener noreferrer" data-reveal>
          <span className="contact-icon"><FaWhatsapp size={21} /></span>
          <div><h2>WhatsApp</h2><p>Chat with us for a quick response.</p></div>
          <ArrowUpRight size={18} />
        </a>
        <a className="contact-card" href="mailto:amrit.git.np@gmail.com" data-reveal>
          <span className="contact-icon"><Mail size={20} /></span>
          <div><h2>Email</h2><p>Send a message to amrit.git.np@gmail.com.</p></div>
          <ArrowUpRight size={18} />
        </a>
      </div></section>
    </>
  );
}
