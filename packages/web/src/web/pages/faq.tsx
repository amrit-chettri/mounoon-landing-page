import { ChevronDown } from 'lucide-react';
import { faqs } from '../site-content';

export default function FAQ() {
  return (
    <>
      <section className="page-intro"><div className="wrap"><div className="eyebrow">FAQ</div><h1>Frequently asked questions</h1><p>Useful answers before you get started.</p></div></section>
      <section className="section faq" id="faq" tabIndex={-1}><div className="wrap faq-inner">
        <div className="faq-list" data-reveal>{faqs.map(({question, answer}, i) => <details name="faq" key={question}><summary><span><small>0{i+1}</small>{question}</span><ChevronDown size={18} /></summary><div className="faq-answer">{answer}</div></details>)}</div>
      </div></section>
    </>
  );
}
