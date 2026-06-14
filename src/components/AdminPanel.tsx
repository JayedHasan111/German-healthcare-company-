import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Tag, 
  Users, 
  TrendingUp, 
  ChevronRight, 
  CheckCircle, 
  Clock, 
  Truck, 
  X, 
  Plus, 
  Trash2, 
  Sparkles,
  RefreshCw,
  PackageCheck
} from 'lucide-react';
import { Product, Order, Coupon, Language } from '../types';
import { translations } from '../translations';

interface AdminPanelProps {
  currentLang: Language;
  onClose: () => void;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  coupons: Coupon[];
  setCoupons: React.Dispatch<React.SetStateAction<Coupon[]>>;
  subscribers: string[];
}

export default function AdminPanel({
  currentLang,
  onClose,
  products,
  setProducts,
  orders,
  setOrders,
  coupons,
  setCoupons,
  subscribers
}: AdminPanelProps) {
  const t = translations[currentLang];
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'coupons' | 'customers'>('dashboard');

  // Input states for creating objects in WooCommerce simulated backend
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState(15);
  const [newCouponDesc, setNewCouponDesc] = useState('');

  // Editing product states
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editStock, setEditStock] = useState<number>(0);

  // Stats calculation
  const totalSales = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'shipped').length;
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'processing').length;

  const lowStockProducts = products.filter(p => p.stock <= 30);

  const handleUpdateProduct = (id: string) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          price: editPrice > 0 ? editPrice : p.price,
          stock: editStock >= 0 ? editStock : p.stock
        };
      }
      return p;
    }));
    setEditingProductId(null);
  };

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { ...o, status: newStatus };
      }
      return o;
    }));
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;

    const codeUpper = newCouponCode.toUpperCase().replace(/\s+/g, '');
    const exists = coupons.some(c => c.code === codeUpper);
    if (exists) {
      alert("Coupon code already exists in WooCommerce backend database!");
      return;
    }

    const newCoupon: Coupon = {
      code: codeUpper,
      discountPercent: Number(newCouponDiscount),
      description: {
        en: newCouponDesc || `${newCouponDiscount}% VIP Discount`,
        de: newCouponDesc || `${newCouponDiscount}% VIP-Rabatt`,
        ar: newCouponDesc || `خصم VIP بقيمة ${newCouponDiscount}%`
      },
      isActive: true
    };

    setCoupons(prev => [newCoupon, ...prev]);
    setNewCouponCode('');
    setNewCouponDesc('');
  };

  const handleDeleteCoupon = (code: string) => {
    setCoupons(prev => prev.filter(c => c.code !== code));
  };

  return (
    <div className="fixed inset-0 bg-brand-charcoal/85 z-50 overflow-y-auto flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-brand-warm-white w-full max-w-6xl rounded-lg shadow-2xl border border-brand-beige-dark/50 overflow-hidden flex flex-col md:flex-row h-[90vh]">
        
        {/* WP Admin Sidebar */}
        <div className="w-full md:w-64 bg-brand-green text-brand-beige p-6 flex flex-col justify-between border-r border-brand-green-light">
          <div>
            {/* WordPress Dashboard Header */}
            <div className="flex items-center space-x-3 rtl:space-x-reverse mb-8">
              <div className="bg-brand-gold text-brand-green p-2 rounded-md font-bold font-mono text-xl">
                W
              </div>
              <div>
                <h3 className="font-display font-semibold text-base text-brand-warm-white tracking-wide">
                  WooCommerce
                </h3>
                <span className="text-[10px] uppercase font-mono text-brand-gold tracking-widest block">
                  v8.6 Stable Admin
                </span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full text-left rtl:text-right px-4 py-3 rounded-md font-medium text-xs flex items-center space-x-3 rtl:space-x-reverse transition-colors ${
                  activeTab === 'dashboard' 
                    ? 'bg-brand-gold text-brand-green' 
                    : 'hover:bg-brand-green-light text-brand-beige/80 hover:text-brand-warm-white'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>{t.adminDashboard}</span>
              </button>
              
              <button
                onClick={() => setActiveTab('products')}
                className={`w-full text-left rtl:text-right px-4 py-3 rounded-md font-medium text-xs flex items-center space-x-3 rtl:space-x-reverse transition-colors ${
                  activeTab === 'products' 
                    ? 'bg-brand-gold text-brand-green' 
                    : 'hover:bg-brand-green-light text-brand-beige/80 hover:text-brand-warm-white'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.adminProducts}</span>
                {lowStockProducts.length > 0 && (
                  <span className="bg-amber-600 text-white font-mono text-[10px] px-2 py-0.5 rounded-full ml-auto rtl:mr-auto">
                    {lowStockProducts.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full text-left rtl:text-right px-4 py-3 rounded-md font-medium text-xs flex items-center space-x-3 rtl:space-x-reverse transition-colors ${
                  activeTab === 'orders' 
                    ? 'bg-brand-gold text-brand-green' 
                    : 'hover:bg-brand-green-light text-brand-beige/80 hover:text-brand-warm-white'
                }`}
              >
                <PackageCheck className="w-4 h-4" />
                <span>{t.adminOrders}</span>
                {pendingOrders > 0 && (
                  <span className="bg-red-600 text-white font-mono text-[10px] px-2 py-0.5 rounded-full ml-auto rtl:mr-auto">
                    {pendingOrders}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('coupons')}
                className={`w-full text-left rtl:text-right px-4 py-3 rounded-md font-medium text-xs flex items-center space-x-3 rtl:space-x-reverse transition-colors ${
                  activeTab === 'coupons' 
                    ? 'bg-brand-gold text-brand-green' 
                    : 'hover:bg-brand-green-light text-brand-beige/80 hover:text-brand-warm-white'
                }`}
              >
                <Tag className="w-4 h-4" />
                <span>{t.adminCoupons}</span>
              </button>

              <button
                onClick={() => setActiveTab('customers')}
                className={`w-full text-left rtl:text-right px-4 py-3 rounded-md font-medium text-xs flex items-center space-x-3 rtl:space-x-reverse transition-colors ${
                  activeTab === 'customers' 
                    ? 'bg-brand-gold text-brand-green' 
                    : 'hover:bg-brand-green-light text-brand-beige/80 hover:text-brand-warm-white'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>{t.adminCustomers}</span>
                {subscribers.length > 0 && (
                  <span className="bg-brand-gold text-brand-green font-mono text-[10px] px-2 py-0.5 rounded-full ml-auto rtl:mr-auto">
                    {subscribers.length}
                  </span>
                )}
              </button>
            </nav>
          </div>

          {/* Quick Info & Leave */}
          <div className="mt-8 border-t border-brand-green-light pt-6">
            <div className="bg-black/20 p-3 rounded-md mb-4 text-[11px] text-brand-beige/70 font-mono">
              <p className="font-semibold text-brand-gold mb-1">STATION STATUS</p>
              <p>● Live DB Connected</p>
              <p>📍 Munich server #1</p>
              <p>📈 CRM: Online</p>
            </div>
            <button 
              onClick={onClose}
              className="w-full text-center bg-brand-gold hover:bg-brand-gold/90 text-brand-green font-semibold py-2 rounded text-xs tracking-wider uppercase transition-all"
            >
              ← Back to Shop
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          
          {/* Dashboard Header Bar */}
          <header className="bg-brand-beige border-b border-brand-beige-dark/40 px-8 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <h2 className="font-display font-bold text-lg text-brand-green">
                {t.adminWpTitle}
              </h2>
              <span className="bg-brand-green/10 text-brand-green text-[11px] font-semibold px-2 py-0.5 rounded uppercase font-mono">
                Store Console
              </span>
            </div>
            <button 
              onClick={onClose}
              className="text-brand-text-muted hover:text-brand-green p-1 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </header>

          {/* Body Section */}
          <main className="flex-1 overflow-y-auto p-8 bg-[#FAF9F5]">

            {/* DASHBOARD TAB */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8 animate-fade-in">
                {/* Visual Header Banner */}
                <div className="bg-gradient-to-r from-brand-green to-brand-green-light text-brand-beige p-6 rounded-lg shadow-sm border border-brand-green-light flex flex-col md:flex-row justify-between items-start md:items-center">
                  <div className="mb-4 md:mb-0">
                    <h4 className="font-display font-medium text-lg text-brand-warm-white flex items-center gap-2">
                      <Sparkles className="text-brand-gold w-5 h-5" />
                      Guten Tag, {t.brandName} Merchant Portal
                    </h4>
                    <p className="text-xs text-brand-beige/70 mt-1">
                      Monitor catalog, modify retail pricing, manage dynamic discount sheets, and inspect orders placed through your checkout funnel.
                    </p>
                  </div>
                  <div className="bg-brand-gold/15 text-brand-gold border border-brand-gold/35 text-[11px] font-mono px-3 py-1.5 rounded uppercase tracking-wider">
                    GERMAN BIO-COMPLIANT CRM
                  </div>
                </div>

                {/* Primary Metric Widgets */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-brand-warm-white p-5 rounded-lg border border-brand-beige-dark/50 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-mono font-bold text-brand-text-muted uppercase tracking-widest">
                        {t.adminTotalSales}
                      </p>
                      <h3 className="font-display font-bold text-2xl text-brand-green mt-1">
                        €{totalSales.toFixed(2)}
                      </h3>
                      <p className="text-[10px] text-green-700 font-medium mt-1">
                        ↑ 100% Secure Flow
                      </p>
                    </div>
                    <div className="p-3 bg-brand-beige rounded-full text-brand-green">
                      <TrendingUp className="w-5 h-5 text-brand-gold" />
                    </div>
                  </div>

                  <div className="bg-brand-warm-white p-5 rounded-lg border border-brand-beige-dark/50 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-mono font-bold text-brand-text-muted uppercase tracking-widest">
                        {t.adminTotalOrders}
                      </p>
                      <h3 className="font-display font-bold text-2xl text-brand-green mt-1">
                        {orders.length}
                      </h3>
                      <p className="text-[10px] text-brand-text-muted mt-1">
                        {completedOrders} fulfilled / {pendingOrders} pending
                      </p>
                    </div>
                    <div className="p-3 bg-brand-beige rounded-full text-brand-green">
                      <ShoppingBag className="w-5 h-5 text-brand-gold" />
                    </div>
                  </div>

                  <div className="bg-brand-warm-white p-5 rounded-lg border border-brand-beige-dark/50 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-mono font-bold text-brand-text-muted uppercase tracking-widest">
                        {t.adminConvRate}
                      </p>
                      <h3 className="font-display font-bold text-2xl text-brand-green mt-1">
                        3.65%
                      </h3>
                      <p className="text-[10px] text-green-700 font-medium mt-1">
                        ↑ German medicinal tier average (2.5%)
                      </p>
                    </div>
                    <div className="p-3 bg-brand-beige rounded-full text-brand-green">
                      <Clock className="w-5 h-5 text-brand-gold" />
                    </div>
                  </div>

                  <div className="bg-brand-warm-white p-5 rounded-lg border border-brand-beige-dark/50 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-mono font-bold text-brand-text-muted uppercase tracking-widest">
                        {t.adminCustomers}
                      </p>
                      <h3 className="font-display font-bold text-2xl text-brand-green mt-1">
                        {subscribers.length + orders.length}
                      </h3>
                      <p className="text-[10px] text-brand-text-muted mt-1">
                        {subscribers.length} newsletter list
                      </p>
                    </div>
                    <div className="p-3 bg-brand-beige rounded-full text-brand-green">
                      <Users className="w-5 h-5 text-brand-gold" />
                    </div>
                  </div>
                </div>

                {/* Dashboard Secondary Grid: Dynamic Charts + Recent Activities */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Dynamic Sales Trend Graph (Custom beautifully styled Vector SVG) */}
                  <div className="bg-brand-warm-white p-6 rounded-lg border border-brand-beige-dark/50 shadow-sm md:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="font-display font-semibold text-sm text-brand-green uppercase tracking-wide">
                        Gross Weekly Revenue Trajectory
                      </h4>
                      <span className="text-[11px] font-mono bg-brand-beige text-brand-green px-2.5 py-1 rounded">
                        2026 Quarter 2
                      </span>
                    </div>

                    {/* Elegant custom line graph built of raw SVG elements */}
                    <div className="h-44 w-full flex items-end justify-between relative mt-4">
                      {/* Grid Lines */}
                      <div className="absolute inset-x-0 top-0 border-t border-brand-beige-dark/15"></div>
                      <div className="absolute inset-x-0 bottom-1/3 border-t border-brand-beige-dark/15"></div>
                      <div className="absolute inset-x-0 bottom-2/3 border-t border-brand-beige-dark/15"></div>

                      {/* Bar columns representing luxury aesthetics */}
                      <svg className="absolute inset-0 w-full h-full" overflow="visible">
                        {/* Shaded Area */}
                        <path 
                          d="M0,176 L150,110 L300,125 L450,45 L600,60 L750,10 L750,176 Z" 
                          fill="url(#gradient-green)" 
                          opacity="0.08"
                        />
                        {/* Line Path */}
                        <path 
                          d="M0,130 Q150,110 300,125 T450,45 T600,60 T750,10" 
                          fill="none" 
                          stroke="#C0A16B" 
                          strokeWidth="3.5" 
                        />
                        {/* Glow Gradient */}
                        <defs>
                          <linearGradient id="gradient-green" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0D2C1E" />
                            <stop offset="100%" stopColor="#FCFBF8" />
                          </linearGradient>
                        </defs>
                        {/* Data Points */}
                        <circle cx="150" cy="110" r="5" fill="#0D2C1E" stroke="#C0A16B" strokeWidth="1.5" />
                        <circle cx="300" cy="125" r="5" fill="#0D2C1E" stroke="#C0A16B" strokeWidth="1.5" />
                        <circle cx="450" cy="45" r="5" fill="#0D2C1E" stroke="#C0A16B" strokeWidth="1.5" />
                        <circle cx="600" cy="60" r="5" fill="#0D2C1E" stroke="#C0A16B" strokeWidth="1.5" />
                        <circle cx="750" cy="10" r="5" fill="#0D2C1E" stroke="#C0A16B" strokeWidth="1.5" />
                      </svg>

                      {/* X Axis labels */}
                      <span className="text-[9px] font-mono text-brand-text-muted mt-2">Mon</span>
                      <span className="text-[9px] font-mono text-brand-text-muted mt-2">Tue</span>
                      <span className="text-[9px] font-mono text-brand-text-muted mt-2">Wed</span>
                      <span className="text-[9px] font-mono text-brand-text-muted mt-2">Thu</span>
                      <span className="text-[9px] font-mono text-brand-text-muted mt-2">Fri</span>
                      <span className="text-[9px] font-mono text-brand-text-muted mt-2">Sat (Today)</span>
                    </div>
                  </div>

                    {/* Stock Alert Warning Station */}
                  <div className="bg-brand-warm-white p-6 rounded-lg border border-brand-beige-dark/50 shadow-sm flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-semibold text-sm text-brand-green uppercase tracking-wide mb-4">
                        {t.adminStockAlert}
                      </h4>

                      <div className="space-y-3">
                        {products.map(p => {
                          const stockPct = (p.stock / 150) * 100;
                          return (
                            <div key={p.id} className="text-xs">
                              <div className="flex justify-between font-medium text-brand-green mb-1">
                                <span className="truncate max-w-[150px]">{p.name[currentLang]}</span>
                                <span className="font-mono text-brand-text-muted">{p.stock} units left</span>
                              </div>
                              <div className="w-full bg-brand-beige h-1.5 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${p.stock <= 30 ? 'bg-amber-600' : 'bg-brand-green'}`}
                                  style={{ width: `${Math.min(stockPct, 100)}%` }}
                                ></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <p className="text-[10px] text-brand-text-muted italic border-t border-brand-beige-dark/40 pt-3 mt-4">
                      *Auto-restock triggers at &lt; 20 units via DHL Bavaria Cargo node.
                    </p>
                  </div>
                </div>
              </div>
            )}


            {/* PRODUCTS TAB */}
            {activeTab === 'products' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-display font-bold text-lg text-brand-green">
                      WooCommerce Product Manager
                    </h3>
                    <p className="text-xs text-brand-text-muted mt-0.5">
                      Direct stock override & pricing injection. Changes immediately propagate to frontend storefront.
                    </p>
                  </div>
                </div>

                <div className="bg-brand-warm-white rounded-lg border border-brand-beige-dark/50 overflow-hidden shadow-sm">
                  <table className="w-full text-left rtl:text-right text-xs">
                    <thead className="bg-brand-beige text-brand-green font-semibold uppercase font-mono text-[10px] tracking-wider border-b border-brand-beige-dark/50">
                      <tr>
                        <th className="px-6 py-4">Product Specs</th>
                        <th className="px-6 py-4">SKU</th>
                        <th className="px-6 py-4">Retail Price</th>
                        <th className="px-6 py-4">Available Stock</th>
                        <th className="px-6 py-4 text-right rtl:text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-beige-dark/30 font-medium">
                      {products.map(p => (
                        <tr key={p.id} className="hover:bg-brand-beige/20 transition-colors">
                          <td className="px-6 py-4 flex items-center space-x-3 rtl:space-x-reverse">
                            <img className="w-10 h-10 object-cover rounded border border-brand-beige-dark/40" src={p.image} alt={p.name.en} />
                            <div>
                              <span className="block font-bold text-brand-green text-sm">{p.name[currentLang]}</span>
                              <span className="block text-[10px] font-mono text-brand-text-muted">{p.size}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-mono text-brand-text-muted">{p.sku}</td>
                          <td className="px-6 py-4 font-mono text-sm">
                            {editingProductId === p.id ? (
                              <input 
                                type="number" 
                                value={editPrice} 
                                onChange={(e) => setEditPrice(Number(e.target.value))}
                                className="w-20 px-2 py-1 bg-white border border-brand-beige-dark rounded font-mono"
                              />
                            ) : (
                              `€${p.price.toFixed(2)}`
                            )}
                          </td>
                          <td className="px-6 py-4 font-mono">
                            {editingProductId === p.id ? (
                              <input 
                                type="number" 
                                value={editStock} 
                                onChange={(e) => setEditStock(Number(e.target.value))}
                                className="w-20 px-2 py-1 bg-white border border-brand-beige-dark rounded font-mono"
                              />
                            ) : (
                              <span className={`px-2 py-1 rounded text-[10px] ${p.stock <= 30 ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                                {p.stock} units
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-right rtl:text-left">
                            {editingProductId === p.id ? (
                              <div className="flex justify-end space-x-2 rtl:space-x-reverse">
                                <button 
                                  onClick={() => handleUpdateProduct(p.id)}
                                  className="bg-brand-green text-brand-beige px-3 py-1.5 rounded hover:bg-brand-green-light font-semibold text-[11px]"
                                >
                                  Save
                                </button>
                                <button 
                                  onClick={() => setEditingProductId(null)}
                                  className="bg-gray-200 text-gray-700 px-3 py-1.5 rounded hover:bg-gray-300 text-[11px]"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button 
                                onClick={() => {
                                  setEditingProductId(p.id);
                                  setEditPrice(p.price);
                                  setEditStock(p.stock);
                                }}
                                className="text-brand-green bg-brand-beige hover:bg-brand-gold hover:text-brand-green px-3 py-1.5 rounded transition-all font-semibold"
                              >
                                Edit Stock & Price
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}


            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h3 className="font-display font-bold text-lg text-brand-green">
                    WooCommerce Live Orders Station
                  </h3>
                  <p className="text-xs text-brand-text-muted mt-0.5">
                    Orders received from international customers. Set order state to Shipped/Completed to trigger automated DHL notifications.
                  </p>
                </div>

                <div className="bg-brand-warm-white rounded-lg border border-brand-beige-dark/50 overflow-hidden shadow-sm">
                  {orders.length === 0 ? (
                    <div className="p-12 text-center text-brand-text-muted">
                      No order signals detected. Purchase items using the front store checkout to generate database records.
                    </div>
                  ) : (
                    <table className="w-full text-left rtl:text-right text-xs">
                      <thead className="bg-brand-beige text-brand-green font-semibold uppercase font-mono text-[10px] tracking-wider border-b border-brand-beige-dark/50">
                        <tr>
                          <th className="px-6 py-4">Order ID & Date</th>
                          <th className="px-6 py-4">Customer Details</th>
                          <th className="px-6 py-4">Items Summary</th>
                          <th className="px-6 py-4">Total Bill</th>
                          <th className="px-6 py-4">Status & Dispatch Override</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-beige-dark/30">
                        {orders.map(order => (
                          <tr key={order.id} className="hover:bg-brand-beige/20 transition-colors">
                            <td className="px-6 py-4">
                              <span className="block font-mono text-brand-green font-bold text-sm">#{order.id}</span>
                              <span className="block text-[10px] text-brand-text-muted mt-1">{order.date}</span>
                            </td>
                            <td className="px-6 py-4">
                              <span className="block font-bold text-brand-green text-sm">{order.customerName}</span>
                              <span className="block text-[10px] text-brand-text-muted font-mono">{order.email}</span>
                              <span className="block text-[10px] text-brand-text-muted">{order.city}, {order.country}</span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="space-y-0.5 text-[11px] text-brand-text-muted">
                                {order.items.map((item, idx) => (
                                  <div key={idx} className="font-medium">
                                    • {item.productName} <span className="font-mono text-brand-green font-bold">x{item.quantity}</span>
                                  </div>
                                ))}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="font-mono font-bold text-brand-green text-sm">€{order.total.toFixed(2)}</span>
                              <span className="block text-[9px] text-brand-text-muted uppercase font-mono mt-1">via {order.paymentMethod}</span>
                            </td>
                            <td className="px-6 py-4">
                              <select 
                                value={order.status} 
                                onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                                className="px-2.5 py-1.5 bg-white border border-brand-beige-dark rounded font-sans font-semibold text-xs text-brand-green capitalize shadow-sm focus:ring-1 focus:ring-brand-gold"
                              >
                                <option value="pending">Pending Auth</option>
                                <option value="processing">Processing in Bavaria</option>
                                <option value="shipped">Shipped (DHL Flight)</option>
                                <option value="completed">Completed Delivery</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}


            {/* COUPONS TAB */}
            {activeTab === 'coupons' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h3 className="font-display font-bold text-lg text-brand-green">
                    {t.adminManageCoupon}
                  </h3>
                  <p className="text-xs text-brand-text-muted mt-0.5">
                    Generate global promotional discount sheets. Customers can apply codes during the checkout drawer to earn discount percentages.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Create New Coupon Panel */}
                  <div className="bg-brand-warm-white p-6 rounded-lg border border-brand-beige-dark/50 shadow-sm">
                    <h4 className="font-display font-semibold text-xs text-brand-green uppercase tracking-wider mb-4">
                      Create Discount Promo Code
                    </h4>
                    <form onSubmit={handleCreateCoupon} className="space-y-4">
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-brand-text-muted mb-1">Coupon code</label>
                        <input 
                          type="text" 
                          placeholder="e.g. BAVARIA30" 
                          value={newCouponCode}
                          onChange={(e) => setNewCouponCode(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs uppercase font-mono font-bold"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-brand-text-muted mb-1">Discount percentage (%)</label>
                        <input 
                          type="number" 
                          min="5" 
                          max="95"
                          value={newCouponDiscount}
                          onChange={(e) => setNewCouponDiscount(Number(e.target.value))}
                          className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs font-mono"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono font-bold text-brand-text-muted mb-1">Description (Internal / Promo Info)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 30% Elite Bavarian Care Discount" 
                          value={newCouponDesc}
                          onChange={(e) => setNewCouponDesc(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs font-sans"
                        />
                      </div>
                      <button 
                        type="submit" 
                        className="w-full bg-brand-green hover:bg-brand-green-light text-brand-beige hover:text-brand-warm-white transition-colors duration-300 font-semibold py-2 rounded text-xs tracking-wider uppercase flex items-center justify-center gap-2"
                      >
                        <Plus className="w-4 h-4" /> Create Coupon
                      </button>
                    </form>
                  </div>

                  {/* Coupon List Panel */}
                  <div className="bg-brand-warm-white p-6 rounded-lg border border-brand-beige-dark/50 shadow-sm md:col-span-2">
                    <h4 className="font-display font-semibold text-xs text-brand-green uppercase tracking-wider mb-4">
                      Active Store Coupons Database
                    </h4>
                    <div className="divide-y divide-brand-beige-dark/30">
                      {coupons.map((c, idx) => (
                        <div key={idx} className="py-4 flex items-center justify-between first:pt-0 last:pb-0">
                          <div>
                            <span className="inline-block bg-brand-beige text-brand-green font-mono font-bold text-sm px-2.5 py-1 rounded border border-brand-beige-dark/30">
                              {c.code}
                            </span>
                            <span className="block text-xs font-medium text-brand-green mt-1">
                              {c.description[currentLang]}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 rtl:space-x-reverse">
                            <span className="font-mono text-xs font-bold text-brand-gold bg-brand-gold/10 px-2 py-1 rounded uppercase">
                              {c.discountPercent}% Off
                            </span>
                            <button 
                              onClick={() => handleDeleteCoupon(c.code)}
                              className="text-brand-text-muted hover:text-red-700 p-1.5 rounded transition-all"
                              title="Delete Coupon"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}


            {/* CUSTOMERS TAB */}
            {activeTab === 'customers' && (
              <div className="space-y-6 animate-fade-in font-sans">
                <div>
                  <h3 className="font-display font-bold text-lg text-brand-green">
                    Subscriber CRM Database
                  </h3>
                  <p className="text-xs text-brand-text-muted mt-0.5">
                    Newsletter subscribers from the landing page. Safe to synchronise with external marketing channels like Mailchimp or Klaviyo.
                  </p>
                </div>

                <div className="bg-brand-warm-white rounded-lg border border-brand-beige-dark/50 overflow-hidden shadow-sm">
                  {subscribers.length === 0 ? (
                    <div className="p-12 text-center text-brand-text-muted">
                      No subscriber profiles captured yet. Fill out the footer newsletter widget to trigger subscriber additions.
                    </div>
                  ) : (
                    <table className="w-full text-left rtl:text-right text-xs">
                      <thead className="bg-brand-beige text-brand-green font-semibold uppercase font-mono text-[10px] tracking-wider border-b border-brand-beige-dark/50">
                        <tr>
                          <th className="px-6 py-4">Customer E-mail Profile</th>
                          <th className="px-6 py-4">Date Subscribed</th>
                          <th className="px-6 py-4">Marketing Status</th>
                          <th className="px-6 py-4 text-right rtl:text-left">Integration Sync</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-beige-dark/30 font-medium font-mono text-brand-text-muted">
                        {subscribers.map((mail, idx) => (
                          <tr key={idx} className="hover:bg-brand-beige/20 transition-colors">
                            <td className="px-6 py-4 text-brand-green text-sm font-bold">{mail}</td>
                            <td className="px-6 py-4">2026-06-13 (Today)</td>
                            <td className="px-6 py-4 font-sans text-xs">
                              <span className="bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                                Double Opt-In Verified
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right rtl:text-left font-sans">
                              <span className="text-[10px] bg-brand-gold/15 text-brand-green border border-brand-gold/30 px-2 py-1 rounded">
                                Ready for Klaviyo
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}

          </main>
        </div>

      </div>
    </div>
  );
}
