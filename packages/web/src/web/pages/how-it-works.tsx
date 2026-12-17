const steps = [
  ['Set up your restaurant', 'Add your menu, prices and tables.'],
  ['Put your QR codes out', 'Let guests scan to see the menu or pay.'],
  ['Review your sales', 'See the details of each sale in your admin panel.'],
];

export default function HowItWorks() {
  return (
    <>
      <section className="page-intro"><div className="wrap"><div className="eyebrow">HOW IT WORKS</div><h1>From setup to service</h1><p>A simple start for smoother restaurant operations.</p></div></section>
      <section className="flow" id="how-it-works" tabIndex={-1}><div className="wrap flow-inner"><ol>{steps.map(([label, desc], i) => <li data-reveal key={label}><span className="step">0{i+1}</span><div><h3>{label}</h3><p>{desc}</p></div></li>)}</ol></div></section>
    </>
  );
}
