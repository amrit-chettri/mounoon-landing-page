import { ArrowUpRight, BadgeCheck, CalendarDays, ChartNoAxesCombined, ChevronDown, CircleCheck, CreditCard, Grid2X2, LayoutDashboard, QrCode, Settings, SlidersHorizontal, Store, Utensils } from 'lucide-react';

export function Brand() {
  return <span className="brand"><img src="/restoflow.svg" alt="" width="34" height="34" /><span>RestoFlow</span></span>;
}

const food = [
  ['pizza', 'Margherita Pizza', '329'],
  ['fries', 'Truffle Fries', '199'],
  ['soda', 'Fresh Lime Soda', '129'],
  ['cake', 'Chocolate Lava Cake', '219'],
] as const;

export function GuestMenu() {
  return <div className="phone">
    <div className="phone-island" />
    <div className="phone-status"><span>9:41</span><span>▮▮▮ ▰</span></div>
    <div className="guest-heading"><Store size={11} /><div><b>The Copper Table</b><small>Digital menu</small></div></div>
    <div className="guest-tabs"><span>All items</span><span>Mains</span><span>Drinks</span></div>
    <div className="food-grid">{food.map(([image, name, price]) => <div key={image}><img src={`/images/${image}.webp`} alt="" /><b>{name}</b><small>₹{price}</small></div>)}</div>
  </div>;
}

const chart = 'M0 75 C16 72 22 53 38 57 S60 82 75 64 S99 56 112 45 S130 66 151 49 S172 18 190 29 S210 51 227 34 S250 25 264 13 S282 28 300 8';
export function Trend({ id }: { id: string }) {
  return <svg className="trend" viewBox="0 0 300 94" preserveAspectRatio="none" fill="none">
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#f76232" stopOpacity=".26" /><stop offset="1" stopColor="#f76232" stopOpacity="0" /></linearGradient></defs>
    {[14,37,60,83].map(y => <path key={y} d={`M0 ${y} H300`} stroke="#eceef1" strokeDasharray="3 3" />)}
    <path d={`${chart} L300 94 H0 Z`} fill={`url(#${id})`} />
    <path d={chart} stroke="#eb6337" strokeWidth="2.3" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
  </svg>;
}

const dashboardNav = [[LayoutDashboard, 'Overview'], [Utensils, 'Menu'], [Grid2X2, 'Tables'], [ChartNoAxesCombined, 'Sales'], [QrCode, 'QR codes'], [Settings, 'Settings']] as const;
const orders = [['#1042', 'Table 04', '₹840'], ['#1041', 'Table 02', '₹1,260'], ['#1040', 'Table 08', '₹620']];
export function Dashboard() {
  return <div className="dashboard">
    <aside className="dash-side"><Brand /><div className="dash-nav-label">WORKSPACE</div>{dashboardNav.map(([Icon, label]) => <div key={label} className={`dash-nav ${label === 'Overview' ? 'dash-active' : ''}`}><Icon size={13} />{label}</div>)}<div className="dash-account"><span>CT</span><div>The Copper Table<small>Restaurant admin</small></div></div></aside>
    <div className="dash-main">
      <div className="dash-top"><span>Workspace <i>/</i> Overview</span><span className="dash-avatar">CT</span></div>
      <div className="dash-welcome"><div><b>Overview</b><small>Here’s what’s happening at The Copper Table.</small></div><span><CalendarDays size={10} /> Last 7 days <ChevronDown size={9} /></span></div>
      <div className="dash-metrics">{[['Total sales', '₹48,650', '+12.4%'], ['Orders', '312', '+8.1%'], ['Average order', '₹156', '+4.0%']].map(([label, num, change]) => <div key={label}><small>{label}</small><b>{num}</b><em><ArrowUpRight size={9} />{change}</em></div>)}</div>
      <div className="dash-chart"><div><b>Sales overview</b><small>● Sales</small></div><Trend id="dash-fill" /><div className="chart-days">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <span key={d}>{d}</span>)}</div></div>
      <div className="dash-orders"><b>Recent orders</b><div className="order-labels"><span>Order</span><span>Table</span><span>Amount</span><span>Status</span></div>{orders.map(([number, table, amount]) => <div key={number}><span>{number}</span><span>{table}</span><span>{amount}</span><small>Paid</small></div>)}</div>
    </div>
  </div>;
}

export function ProductStage() {
  return <div className="hero-stage" role="img" aria-label="Illustrative RestoFlow dashboard with sales charts, recent orders and a guest-facing digital menu">
    <div className="stage-tag"><span /> PRODUCT PREVIEW</div>
    <div className="stage-art" aria-hidden="true"><Dashboard /><div className="stage-phone"><GuestMenu /></div>
    <div className="paid-pop"><span><CircleCheck size={16} /></span><div><b>Payment received</b><small>Table 04 · ₹840</small></div></div></div>
  </div>;
}

// An intentionally non-scannable QR motif for the marketing illustration.
function SampleQr() {
  const finders = [[0,0],[14,0],[0,14]] as const;
  return <svg viewBox="-1 -1 23 23" shapeRendering="crispEdges" aria-hidden="true">{Array.from({length:441}, (_,i) => {
    const x=i%21, y=Math.floor(i/21);
    const inFinder=finders.some(([a,b]) => x >= a-1 && x <= a+7 && y >= b-1 && y <= b+7);
    return !inFinder && (x*7+y*11+x*y*3)%19<9 ? <rect key={i} x={x} y={y} width="1" height="1" /> : null;
  })}{finders.map(([x,y]) => <g key={`${x},${y}`}><rect x={x} y={y} width="7" height="7" /><rect x={x+1} y={y+1} width="5" height="5" fill="#fff7e9" /><rect x={x+2} y={y+2} width="3" height="3" /></g>)}</svg>;
}

export function MenuVisual() { return <div className="visual menu-visual" aria-hidden="true"><div className="menu-qr"><QrCode size={22} /><b>Table 04</b><small>Scan to view menu</small></div><div className="feature-phone"><GuestMenu /></div></div>; }
export function PayVisual() { return <div className="visual pay-visual" aria-hidden="true"><img src="/images/pay-counter.webp" alt="" loading="lazy" /><div className="sample-qr"><b>SCAN TO PAY</b><SampleQr /></div><div className="sample-payment"><span><BadgeCheck size={20} /></span><small>Payment successful</small><b>₹840.00</b><div><CreditCard size={11} /> Table 04</div></div></div>; }
export function SalesVisual() { return <div className="visual sales-visual" aria-hidden="true"><div className="mini-sales"><div><span>Total sales</span><span>Last 7 days <ChevronDown size={9} /></span></div><b>₹48,650</b><Trend id="feature-fill" /><div className="chart-days">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <span key={d}>{d}</span>)}</div></div></div>; }
export function EditorVisual() { return <div className="visual editor-visual" aria-hidden="true"><div className="mini-editor"><div className="editor-head"><span><SlidersHorizontal size={12} /> Menu items</span><small>+ Add item</small></div>{food.slice(0,3).map(([image,name,price]) => <div className="editor-row" key={image}><img src={`/images/${image}.webp`} alt="" loading="lazy" /><b>{name}</b><small>₹{price}</small><span /></div>)}</div></div>; }
export function FloorVisual() { return <div className="visual floor-visual" aria-hidden="true"><div className="floor-plan"><div className="floor-title"><b>Floor plan</b><small><i /> Available <i /> Occupied</small></div><div className="floor-grid">{['01','02','03','04','05','06'].map((n, i) => <span key={n} className={i===1||i===3 ? 'busy' : ''}>Table {n}</span>)}</div></div></div>; }
