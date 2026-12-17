import { ClipboardList, CreditCard, Grid2X2, QrCode, SlidersHorizontal } from 'lucide-react';
import { EditorVisual, FloorVisual, MenuVisual, PayVisual, SalesVisual } from '../components/product-visuals';

const features = [
  { name: 'QR digital menu', text: 'Give guests a QR code they can scan to browse your menu on their phones.', icon: QrCode, visual: MenuVisual },
  { name: 'QR payments', text: 'Give guests a dedicated payment QR code for your restaurant.', icon: CreditCard, visual: PayVisual },
  { name: 'Detailed sales records', text: 'See each sale and review your totals by day, week or month.', icon: ClipboardList, visual: SalesVisual },
  { name: 'Menu customization & pricing', text: 'Add items, organize your menu and set or update prices from your admin panel.', icon: SlidersHorizontal, visual: EditorVisual },
  { name: 'Table management', text: 'Set up your tables and see which are available or occupied.', icon: Grid2X2, visual: FloorVisual },
];

export default function Features() {
  return (
    <>
      <section className="page-intro"><div className="wrap"><div className="eyebrow">FEATURES</div><h1>Tools for every shift</h1><p>From the first menu scan to the last sale of the day.</p></div></section>
      <section className="section features" id="features" tabIndex={-1}><div className="wrap">
        <div className="feature-grid">{features.map(({name,text,icon: Icon,visual: Visual}) => <div className="card-stack feature-slot" data-reveal key={name}><article className="feature-card"><Visual /><div className="feature-copy"><span className="feature-icon"><Icon size={18} strokeWidth={1.9} /></span><h3>{name}</h3><p>{text}</p></div></article></div>)}</div>
      </div></section>
    </>
  );
}
