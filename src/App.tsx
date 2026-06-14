import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  ShoppingBag, 
  Heart, 
  SlidersHorizontal, 
  MapPin, 
  Phone, 
  Mail, 
  Award, 
  ShieldCheck, 
  Leaf, 
  ChevronDown, 
  ExternalLink,
  Sparkles,
  ArrowRight,
  Info,
  Undo,
  Star,
  CheckCircle
} from 'lucide-react';

import { Product, CartItem, Order, Coupon, Language } from './types';
import { initialProducts, initialCoupons, mockReviews } from './data/products';
import { translations } from './translations';

// Components
import TrustBar from './components/TrustBar';
import AdminPanel from './components/AdminPanel';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderConfirmationModal from './components/OrderConfirmationModal';

export default function App() {
  // Brand Configuration
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [activeView, setActiveView] = useState<'home' | 'shop' | 'about' | 'contact' | 'faq' | 'impressum' | 'privacy' | 'returns'>('home');
  const t = translations[currentLang];
  const isRtl = currentLang === 'ar';

  // Core Database States (Synchronized between Merchant backend & Frontend customer face)
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [orders, setOrders] = useState<Order[]>([]);
  const [subscribers, setSubscribers] = useState<string[]>(['johann.schmidt@berlin.de', 'fatima.almansoori@dubai.ae']);

  // UI Interactive States
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);

  // Modals & Panels visibility
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // Newsletter form state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Selected FAQ item Index (for sliding accordion)
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // Automatically enforce LTR/RTL on body
  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
  }, [currentLang, isRtl]);

  // Wishlist actions
  const handleToggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  // Cart actions
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    if (product.stock === 0) return;

    setCartItems(prev => {
      const exists = prev.find(item => item.product.id === product.id);
      if (exists) {
        // Enforce max stock limit check
        const newQty = Math.min(exists.quantity + quantity, product.stock);
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: newQty } 
            : item
        );
      }
      return [...prev, { product, quantity }];
    });

    // Auto open cart drawer for better conversion feedback
    setIsCartOpen(true);
  };

  const handleUpdateCartQty = (productId: string, newQty: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (newQty < 1) {
      handleRemoveCartItem(productId);
      return;
    }

    const cappedQty = Math.min(newQty, product.stock);

    setCartItems(prev => prev.map(item => 
      item.product.id === productId 
        ? { ...item, quantity: cappedQty } 
        : item
    ));
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  // Coupon validations
  const handleApplyCoupon = (code: string): boolean => {
    const upperCode = code.toUpperCase().trim();
    const coupon = coupons.find(c => c.code === upperCode && c.isActive);
    if (coupon) {
      setActiveCoupon(coupon);
      return true;
    }
    return false;
  };

  // Order placing completion
  const handleOrderComplete = (newOrder: Order) => {
    // 1. Deduct stock levels from our live products database state
    setProducts(prevProducts => 
      prevProducts.map(p => {
        const orderItem = newOrder.items.find(item => item.productId === p.id);
        if (orderItem) {
          return {
            ...p,
            stock: Math.max(0, p.stock - orderItem.quantity)
          };
        }
        return p;
      })
    );

    // 2. Append order to WooCommerce orders database state
    setOrders(prev => [newOrder, ...prev]);

    // 3. Clear shopping cart
    setCartItems([]);
    setActiveCoupon(null);
    setIsCheckoutOpen(false);

    // 4. Trigger visual order invoice receipt modal
    setCompletedOrder(newOrder);
  };

  // Newsletter Submission triggers coupon
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    if (!subscribers.includes(newsletterEmail.trim())) {
      setSubscribers(prev => [...prev, newsletterEmail.trim()]);
    }
    setNewsletterSubmitted(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setNewsletterSubmitted(false);
    }, 6000);
  };

  // Contact Form Submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim()) return;

    setContactSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    setTimeout(() => {
      setContactSubmitted(false);
    }, 6000);
  };

  // Filtering products for listing page
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch = p.name[currentLang].toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.tagline[currentLang].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={`min-h-screen bg-brand-warm-white flex flex-col justify-between selection:bg-brand-gold selection:text-brand-green`}>
      
      {/* 1. TOP UTILITY ANNOUNCEMENT BAR */}
      <div className="bg-[#1A2E26] text-brand-warm-white py-2.5 px-6 border-b border-[#243F34]">
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center text-[10px] md:text-[11px] font-mono tracking-[0.16em] uppercase">
          <span className="flex items-center gap-2 justify-center font-medium md:font-semibold">
            <Award className="w-3.5 h-3.5 text-brand-gold shrink-0 stroke-[1.25]" />
            {currentLang === 'ar' ? 'معيار بافاريا الطبي: نقاء ١٠٠٪ معتمد' : 'BAVARIAN MEDICAL CERTIFIED: 100% PURIFIED'}
          </span>
          <span className="mt-1 sm:mt-0 font-semibold text-brand-gold">
            {currentLang === 'ar' ? 'شحن مجاني للطلبات فوق ٥٠ يورو' : 'COMPLIMENTARY SHIPPING FOR ORDERS ABOVE €50'}
          </span>
        </div>
      </div>

      {/* 2. PREMIUM MULTILINGUAL HEADER */}
      <header className="sticky top-0 bg-[#F9F8F3]/95 backdrop-blur-md z-40 border-b border-[#E1D9CC]/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-22 flex items-center justify-between">
          
          {/* Brand Name Logotype */}
          <button 
            onClick={() => setActiveView('home')}
            className="flex flex-col items-start text-left rtl:text-right cursor-pointer"
          >
            <span className="font-display font-light text-2xl md:text-3xl text-brand-green tracking-[0.25em] uppercase leading-none hover:text-brand-gold transition-colors duration-300">
              {t.brandName}
            </span>
            <span className="font-mono text-[8px] text-brand-gold tracking-[0.35em] font-semibold mt-1.5 uppercase">
              {currentLang === 'de' ? 'Berliner Apotheke • München' : currentLang === 'ar' ? 'برلين • ميونيخ' : 'Berlin • München'}
            </span>
          </button>

          {/* Navigation Links Menu */}
          <nav className="hidden lg:flex items-center space-x-9 rtl:space-x-reverse text-[10px] font-mono uppercase tracking-[0.2em] text-[#1A2E26] font-medium">
            <button 
              onClick={() => setActiveView('home')}
              className={`hover:text-brand-gold transition-colors duration-300 pb-1 border-b-[1.5px] ${activeView === 'home' ? 'border-brand-gold text-brand-gold' : 'border-transparent'}`}
            >
              {t.navHome}
            </button>
            <button 
              onClick={() => { setActiveView('shop'); setSelectedCategory('all'); }}
              className={`hover:text-brand-gold transition-colors duration-300 pb-1 border-b-[1.5px] ${activeView === 'shop' ? 'border-brand-gold text-brand-gold' : 'border-transparent'}`}
            >
              {t.navShop}
            </button>
            <button 
              onClick={() => setActiveView('about')}
              className={`hover:text-brand-gold transition-colors duration-300 pb-1 border-b-[1.5px] ${activeView === 'about' ? 'border-brand-gold text-brand-gold' : 'border-transparent'}`}
            >
              {t.navAbout}
            </button>
            <button 
              onClick={() => setActiveView('contact')}
              className={`hover:text-brand-gold transition-colors duration-300 pb-1 border-b-[1.5px] ${activeView === 'contact' ? 'border-brand-gold text-brand-gold' : 'border-transparent'}`}
            >
              {t.navContact}
            </button>
            <button 
              onClick={() => setActiveView('faq')}
              className={`hover:text-brand-gold transition-colors duration-300 pb-1 border-b-[1.5px] ${activeView === 'faq' ? 'border-brand-gold text-brand-gold' : 'border-transparent'}`}
            >
              {t.navFaq}
            </button>
          </nav>

          {/* Controls Panel (Currency & Language swithers, Wishlist, Cart drawers) */}
          <div className="flex items-center space-x-3 md:space-x-5 rtl:space-x-reverse">
            
            {/* Live Interactive WooCommerce Admin Center Glow Toggle */}
            <button
              onClick={() => setIsAdminOpen(true)}
              className="bg-brand-green/5 text-brand-green border border-brand-green/20 hover:bg-brand-green hover:text-brand-warm-white font-mono text-[9px] font-semibold px-3 py-2 rounded-md uppercase tracking-wider flex items-center gap-2 shadow-2xs hover:shadow-sm transition-all duration-300"
            >
              <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full animate-pulse"></span>
              <span>{t.navAdmin}</span>
            </button>

            {/* Language Selection Interface */}
            <div className="relative group">
              <button 
                className="flex items-center space-x-1 rtl:space-x-reverse text-[#1A2E26] text-[10px] font-mono font-medium uppercase tracking-wider bg-brand-beige/50 py-2 px-3 rounded-md hover:bg-brand-beige transition-all duration-300"
                title="Change store language"
              >
                <Globe className="w-3.5 h-3.5 text-brand-green" />
                <span>{currentLang}</span>
                <ChevronDown className="w-3 h-3 text-brand-gold" />
              </button>
              
              {/* Dropdown Menu pop-over on hover */}
              <div className="absolute right-0 rtl:left-0 top-full mt-1 bg-[#F9F8F3] border border-[#E1D9CC] shadow-xl rounded-md py-1.5 w-32 hidden group-hover:block z-50 animate-fade-in">
                <button 
                  onClick={() => setCurrentLang('en')}
                  className="w-full text-left rtl:text-right px-4 py-2 hover:bg-brand-beige/40 text-[11px] font-mono text-brand-green transition-colors flex items-center justify-between"
                >
                  English <span>🇬🇧</span>
                </button>
                <button 
                  onClick={() => setCurrentLang('de')}
                  className="w-full text-left rtl:text-right px-4 py-2 hover:bg-brand-beige/40 text-[11px] font-mono text-brand-green transition-colors flex items-center justify-between"
                >
                  Deutsch <span>🇩🇪</span>
                </button>
                <button 
                  onClick={() => setCurrentLang('ar')}
                  className="w-full text-left rtl:text-right px-4 py-2 hover:bg-brand-beige/40 text-[11px] font-sans text-brand-green transition-colors flex items-center justify-between"
                >
                  العربية <span>🇸🇦</span>
                </button>
              </div>
            </div>

            {/* Wishlist Icon Counter */}
            <button 
              onClick={() => { setActiveView('shop'); setSelectedCategory('all'); }}
              className="text-brand-green hover:text-brand-gold relative p-1.5 transition-colors duration-300"
              title={t.wishlist}
            >
              <Heart className="w-4.5 h-4.5 stroke-[1.25]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-green font-mono text-[8px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-brand-warm-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Icon Trigger Slide Drawer */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="text-brand-green hover:text-brand-gold relative p-1.5 transition-colors duration-300"
              title={t.cart}
            >
              <ShoppingBag className="w-4.5 h-4.5 stroke-[1.25]" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-green text-brand-beige font-mono text-[8px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-brand-warm-white">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>

        </div>
      </header>


      {/* 3. DYNAMIC PAGES ROUTING VIEWPORT */}
      <main id="main-content-viewport" className="flex-1">

        {/* -------------------- A. HOME PAGE -------------------- */}
        {activeView === 'home' && (
          <div className="animate-fade-in">
            {/* LIFESTYLE HERO BANNER */}
            <section id="hero-interactive" className="relative bg-[#FAF9F5] py-20 md:py-32 overflow-hidden border-b border-[#E1D9CC]/50">
              <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-brand-beige/20 rounded-full blur-[140px] pointer-events-none"></div>
              
              <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                  
                  {/* Left Column Text write-ups */}
                  <div className="lg:col-span-7 space-y-8 text-left rtl:text-right animate-slide-up">
                    
                    {/* Unique German Seal Circular Emblem */}
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-full border border-brand-green/20 flex flex-col items-center justify-center text-[7px] tracking-[0.14em] font-mono text-[#1A2E26] leading-tight text-center uppercase p-1 shrink-0 bg-[#FCFBF8]">
                        <span>MADE IN</span>
                        <span className="font-bold my-0.5 text-[9px] text-[#C5A059]">GERMANY</span>
                        <span>EST. 2026</span>
                      </div>
                      
                      {currentLang === 'ar' ? (
                        <div className="flex flex-col text-right">
                          <span className="font-display font-medium text-2xl text-[#1A2E26] leading-none">طب العناية بالنقاء</span>
                          <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-mono font-medium mt-1.5">Dermatological Precision</span>
                        </div>
                      ) : (
                        <div className="flex flex-col">
                          <span className="font-display font-light text-lg text-[#1A2E26] tracking-wider leading-none">Klinische Reinheit • Active Skin</span>
                          <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-mono font-semibold mt-1.5">Scientific Skincare Science</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <span className="inline-block bg-brand-green/5 text-brand-green border border-brand-green/20 font-mono text-[9px] font-semibold px-3 py-1.5 rounded uppercase tracking-[0.2em]">
                        {t.heroBadge}
                      </span>
                      <h1 className="font-display font-light text-4xl md:text-6xl lg:text-7xl text-brand-green leading-[1.05] tracking-tight">
                        {t.heroTitle}
                      </h1>
                      <p className="text-xs md:text-sm text-brand-text-muted leading-relaxed max-w-xl font-sans">
                        {t.heroSubtitle}
                      </p>
                    </div>
                    
                    {/* CTAs Row */}
                    <div className="pt-2 flex flex-wrap gap-4 items-center">
                      <button 
                        onClick={() => setActiveView('shop')}
                        className="bg-brand-green hover:bg-brand-gold text-[#F9F8F3] hover:text-brand-green border border-brand-green hover:border-brand-gold transition-all duration-500 font-mono text-[10px] uppercase tracking-[0.2em] py-4 px-10 rounded-md shadow-sm active:scale-98 cursor-pointer"
                      >
                        {t.heroCtaShop}
                      </button>
                      <button 
                        onClick={() => setActiveView('about')}
                        className="bg-transparent hover:bg-brand-beige/30 border border-[#E1D9CC] text-brand-green font-mono text-[10px] uppercase tracking-[0.16em] py-4 px-10 rounded-md transition-all duration-500 cursor-pointer"
                      >
                        {t.heroCtaAbout}
                      </button>
                    </div>

                    {/* Quick Bullet Badges */}
                    <div className="pt-6 grid grid-cols-3 gap-6 border-t border-[#E1D9CC]/60 max-w-lg text-[9px] font-mono tracking-[0.14em] font-semibold text-[#556B60]">
                      <div className="flex items-center gap-2">
                        <span className="text-[#C5A059] text-xs">&#10004;</span>
                        <span>0% SILICONES</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[#C5A059] text-xs">&#10004;</span>
                        <span>CERTIFIED VEGAN</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[#C5A059] text-xs">&#10004;</span>
                        <span>MADE IN BAVARIA</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Premium ambient Hero Product imagery CARD */}
                  <div className="lg:col-span-5 relative bg-[#FCFBF8] w-full min-h-[440px] md:min-h-[500px] rounded-xl flex items-center justify-center p-8 border border-[#E1D9CC] overflow-hidden shadow-[0_20px_50px_rgba(26,46,38,0.05)]">
                    <div className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_50%_40%,#F9F8F3,transparent)] pointer-events-none"></div>
                    
                    {/* Decorative layout coordinates */}
                    <div className="absolute top-6 left-6 text-right rtl:text-left pointer-events-none text-[8px] font-mono text-brand-gold/70 tracking-[0.15em] uppercase">
                      MUNICH HQ // 48.1351° N, 11.5820° E
                    </div>

                    {/* Design Masterpiece Layout representation */}
                    <div className="relative w-full max-w-[280px] aspect-[3/4] bg-brand-warm-white rounded-lg shadow-[0_16px_40px_-10px_rgba(26,46,38,0.12)] flex flex-col items-center py-8 px-6 border border-[#E1D9CC]/60 transition-transform duration-[1200ms] hover:scale-[1.03]">
                      <div className="w-16 h-10 bg-brand-green text-brand-gold rounded font-mono text-[9px] tracking-widest font-semibold flex items-center justify-center mb-6">
                        01/KIT
                      </div>
                      <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold/60 to-transparent mb-6"></div>
                      <span className="font-display font-light text-lg tracking-[0.22em] text-[#1A2E26] mb-2">REINHEIT</span>
                      <span className="text-[8px] uppercase tracking-[0.28em] text-brand-gold font-semibold mb-6">PERSONAL CARE RITUAL</span>
                      <div className="w-full h-[1px] bg-[#E1D9CC]/50 mt-auto"></div>
                      <span className="text-[9px] font-mono text-brand-text-muted tracking-widest mt-4">AMERSEE BAYERN</span>
                    </div>

                    <div className="absolute bottom-6 left-6 flex flex-col pointer-events-none">
                      <span className="text-[48px] font-display font-light leading-none text-[#1A2E26]/5 tracking-tighter">DEUTSCH</span>
                      <span className="text-[8px] font-mono uppercase tracking-[0.35em] text-[#1A2E26]/40 mt-1">STANDARDS CODES 2026</span>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* TRUST SIGNAL BADGING BAR */}
            <TrustBar currentLang={currentLang} />

            {/* FEATURED APOTHECARY PRODUCT CAROUSEL OR GRID */}
            <section id="featured-apothecary" className="py-20 max-w-7xl mx-auto px-6">
              <div className="text-center space-y-3 mb-12">
                <span className="font-mono text-[10px] text-brand-gold tracking-widest font-bold uppercase block">
                  ORIGINAL DERMA FORUM GERMANY
                </span>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-brand-green">
                  {t.sectionFeaturedTitle}
                </h2>
                <p className="text-xs text-brand-text-muted leading-relaxed max-w-lg mx-auto">
                  {t.sectionFeaturedSubtitle}
                </p>
              </div>

              {/* Products Rendering Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {products.map(product => (
                  <ProductCard 
                    key={product.id}
                    product={product}
                    currentLang={currentLang}
                    onAddToCart={(p) => handleAddToCart(p, 1)}
                    onQuickView={(p) => setSelectedProduct(p)}
                    isItemInCart={cartItems.some(item => item.product.id === product.id)}
                  />
                ))}
              </div>
            </section>

            {/* STORY / HERITAGE POSITIONING BRAND STATEMENT */}
            <section id="story-heritage" className="bg-[#FAF9F5]/70 border-y border-[#E1D9CC]/50 py-24 overflow-hidden">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                  
                  {/* Left Column: Clinical illustration container */}
                  <div className="lg:col-span-5 min-h-[340px] rounded-xl overflow-hidden bg-white border border-[#E1D9CC] p-8 flex flex-col justify-between shadow-[0_12px_30px_rgba(26,46,38,0.02)] relative">
                    <div className="border border-[#E1D9CC]/50 bg-brand-warm-white p-5 rounded-lg text-xs font-mono text-brand-text-muted">
                      <span className="block font-bold text-brand-green mb-1.5 uppercase tracking-wider">REINHEITS INDEX // STATUS DE-98</span>
                      <p className="text-[11px] leading-relaxed">Tested clinical parameters: Molecular purity index, hypoallergenic rating safety, and sebum lipid balance recovery.</p>
                      
                      {/* Premium elegant bar indicator */}
                      <div className="w-full bg-brand-beige/50 h-1.5 rounded-full overflow-hidden mt-4 border border-[#E1D9CC]/30">
                        <div className="h-full bg-brand-gold w-[98.4%] rounded-full"></div>
                      </div>
                      <span className="block text-[10px] text-brand-gold font-bold mt-2 text-right font-mono tracking-widest">
                        98.4% HIGH PURITY ACTIVE FORMULA
                      </span>
                    </div>

                    <div className="text-xs pt-6 border-t border-[#E1D9CC]/40">
                      <span className="font-display font-medium text-brand-green block mb-1.5 text-sm">Münchener Physikalische Institute 2026</span>
                      <p className="text-brand-text-muted leading-relaxed text-[11px]">Dermatological safety and hypoallergenic evaluations conform strictly under European Cosmetic Regulations (ECNo 1223/2009).</p>
                    </div>
                  </div>

                  {/* Right Column Content details */}
                  <div className="lg:col-span-7 space-y-6 text-left rtl:text-right">
                    <span className="font-mono text-[9px] text-brand-gold tracking-[0.18em] font-semibold uppercase block">
                      BAVARIAN ALPINE WATER EXTRACTIONS
                    </span>
                    <h3 className="font-display font-light text-3xl md:text-4xl text-brand-green">
                      {t.sectionBrandStoryTitle}
                    </h3>
                    <p className="text-xs md:text-sm text-brand-text-muted leading-relaxed">
                      {t.aboutPara1}
                    </p>
                    <p className="text-xs md:text-sm text-brand-text-muted leading-relaxed">
                      {t.aboutPara2}
                    </p>
                    
                    <button 
                      onClick={() => setActiveView('about')}
                      className="text-[10px] text-brand-gold hover:text-brand-green font-mono font-semibold uppercase tracking-[0.15em] flex items-center gap-2 hover:underline transition-all duration-300"
                    >
                      <span>Read the Full Heritage</span>
                      <span>&rarr;</span>
                    </button>
                  </div>

                </div>
              </div>
            </section>

            {/* BUNDLE HIGH CONVERSION BOOSTER STATION */}
            {products.length > 0 && (
              <section id="bundle-booster" className="py-24 max-w-7xl mx-auto px-6">
                <div className="bg-[#1A2E26] text-brand-beige rounded-2xl overflow-hidden border border-[#243F34] flex flex-col lg:flex-row shadow-[0_20px_50px_rgba(26,46,38,0.15)]">
                  
                  {/* Left imagery flatlay */}
                  <div className="w-full lg:w-1/2 h-[320px] lg:h-auto relative overflow-hidden">
                    <img 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" 
                      src="https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=600&auto=format&fit=crop" 
                      alt="Personal Care Kit Bundle" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#1A2E26] via-[#1A2E26]/20 to-transparent"></div>
                  </div>

                  {/* Right Description and Quick Checkout Addition */}
                  <div className="w-full lg:w-1/2 p-8 md:p-14 flex flex-col justify-between text-left rtl:text-right">
                    <div className="space-y-5">
                      <span className="inline-block bg-[#C5A059] text-[#1A2E26] text-[9px] font-mono font-bold px-3 py-1 rounded tracking-[0.14em] uppercase">
                        MOST COVETED PACK • SAVE 15%
                      </span>
                      <h3 className="font-display font-light text-2xl md:text-3.5xl text-brand-warm-white tracking-wide">
                        {products[0].name[currentLang]}
                      </h3>
                      <p className="text-xs md:text-sm text-brand-warm-white/70 leading-relaxed max-w-md font-sans">
                        {products[0].description[currentLang]}
                      </p>

                      <div className="bg-[#1C332A] border border-[#243F34] p-4.5 rounded-lg max-w-md text-xs flex gap-3">
                        <span className="text-brand-gold font-bold mt-0.5">✓</span>
                        <div className="font-sans">
                          <p className="font-semibold text-brand-warm-white mb-1 uppercase text-[10px] tracking-wider">VIP BUNDLE INCLUSION DISCOUNTS</p>
                          <p className="text-brand-warm-white/60 text-[11px] leading-relaxed">Apply promotion coupon code <span className="font-mono text-brand-gold font-semibold">DEUTSCHLAND20</span> in checkout to secure an additional 20% loyalty advantage.</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between border-t border-[#243F34] pt-8 mt-8 lg:mt-0 gap-4">
                      <div>
                        {products[0].originalPrice && (
                          <span className="text-[10px] text-brand-warm-white/55 line-through font-mono block">
                            €{products[0].originalPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="text-3xl font-display font-medium text-brand-gold">
                          €{products[0].price.toFixed(2)}
                        </span>
                      </div>

                      <button
                        onClick={() => handleAddToCart(products[0], 1)}
                        className="bg-[#C5A059] hover:bg-brand-warm-white text-[#1A2E26] hover:text-[#1A2E26] font-mono text-[10px] uppercase tracking-[0.15em] py-4 px-8 rounded-md transition-all duration-500 shadow-sm flex items-center justify-center gap-2 border border-[#C5A059] hover:border-brand-warm-white active:scale-98 cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Inject Bundle to Cart</span>
                      </button>
                    </div>
                  </div>

                </div>
              </section>
            )}

            {/* EXPERT CONSUMER REVIEWS STATION */}
            <section id="reviews-board" className="bg-[#FAF9F5]/35 border-t border-[#E1D9CC]/50 py-24 max-w-7xl mx-auto px-6">
              <div className="text-center space-y-4 mb-16">
                <span className="font-mono text-[9px] text-[#C5A059] tracking-[0.2em] font-semibold uppercase block">
                  CLINICALLY VERIFIED FEEDBACK
                </span>
                <h2 className="font-display font-light text-3xl md:text-4xl text-brand-green tracking-wide">
                  {t.sectionReviewsTitle}
                </h2>
                <p className="text-xs md:text-sm text-brand-text-muted leading-relaxed max-w-xl mx-auto font-sans">
                  {t.sectionReviewsSubtitle}
                </p>
              </div>

              {/* Reviews Stack Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {mockReviews.map((rev, idx) => (
                  <div 
                    id={`review-item-${idx}`}
                    key={idx} 
                    className="bg-white p-8 rounded-xl border border-[#E1D9CC] shadow-[0_12px_30px_rgba(26,46,38,0.02)] relative flex flex-col justify-between hover:shadow-lg transition-transform hover:-translate-y-1 duration-500"
                  >
                    <div>
                      {/* Starts count and date */}
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex text-brand-gold gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current text-[#C5A059]" />
                          ))}
                        </div>
                        <span className="text-[9px] font-mono text-brand-text-muted tracking-wider">{rev.date}</span>
                      </div>

                      {/* Transcribed text */}
                      <p className="text-xs md:text-sm text-brand-green leading-relaxed italic mb-6 font-serif">
                        &ldquo;{rev.text[currentLang]}&rdquo;
                      </p>
                    </div>

                    {/* Author write-ups */}
                    <div className="border-t border-[#E1D9CC]/40 pt-5">
                      <span className="block font-semibold text-brand-green text-[11px] font-sans">
                        {rev.author}
                      </span>
                      <span className="block text-[10px] text-brand-text-muted font-sans font-medium mt-1">
                        {rev.skinType[currentLang]}
                      </span>
                      {rev.verified && (
                        <span className="inline-flex items-center gap-1.5 text-[9px] text-[#243F34] font-mono font-bold mt-2.5 uppercase tracking-[0.12em] bg-[#F4F1EA]/75 px-2.5 py-1 rounded">
                          <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" /> Verified Bavarian Patron
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* COLLAPSIBLE FAQS AND NEWSLETTER STATION */}
            <section id="faq-newsletter-station" className="py-24 max-w-7xl mx-auto px-6 border-t border-[#E1D9CC]/50">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                
                {/* Left Column: Mini collapsible FAQs */}
                <div className="lg:col-span-7 space-y-8">
                  <div>
                    <span className="font-mono text-[9px] text-brand-gold tracking-[0.2em] font-semibold uppercase block mb-2">
                      SUPPORT DESK HELP
                    </span>
                    <h3 className="font-display font-light text-2xl md:text-3xl text-brand-green tracking-wide">
                      {t.sectionFaqTitle}
                    </h3>
                  </div>

                  {/* Accordions list */}
                  <div className="space-y-4 font-sans">
                    {[
                      { q: t.faqQ1, a: t.faqA1 },
                      { q: t.faqQ2, a: t.faqA2 },
                      { q: t.faqQ3, a: t.faqA3 },
                      { q: t.faqQ4, a: t.faqA4 }
                    ].map((item, index) => (
                      <div 
                        id={`faq-accordion-item-${index}`}
                        key={index}
                        className="bg-[#FCFBF8] border border-[#E1D9CC] rounded-xl overflow-hidden transition-all duration-300"
                      >
                        <button
                          onClick={() => setExpandedFaqIndex(expandedFaqIndex === index ? null : index)}
                          className="w-full text-left rtl:text-right px-6 py-5 font-sans font-semibold text-xs md:text-[13px] text-brand-green flex items-center justify-between focus:outline-hidden transition-colors hover:bg-brand-beige/20"
                        >
                          <span className="max-w-[90%] tracking-wide leading-relaxed">{item.q}</span>
                          <span className="text-[#C5A059] font-mono text-base font-bold ml-4">
                            {expandedFaqIndex === index ? '−' : '+'}
                          </span>
                        </button>
                        {expandedFaqIndex === index && (
                          <div className="px-6 pb-5 text-xs text-brand-text-muted leading-relaxed border-t border-[#E1D9CC]/40 pt-4 animate-fade-in font-normal">
                            {item.a}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Custom conversion-focused newsletter capture */}
                <div className="lg:col-span-5 bg-[#FCFBF8] p-8 md:p-10 rounded-2xl border border-[#E1D9CC] shadow-[0_12px_35px_rgba(26,46,38,0.02)]">
                  <span className="font-mono text-[9px] text-[#C5A059] tracking-[0.2em] font-semibold uppercase block mb-2">
                    SUBSCRIBER OPT-IN
                  </span>
                  <h4 className="font-display font-light text-xl md:text-2xl text-brand-green leading-tight mb-3">
                    {t.sectionNewsletterTitle}
                  </h4>
                  <p className="text-xs text-brand-text-muted leading-relaxed mb-8">
                    {t.sectionNewsletterSubtitle}
                  </p>

                  {newsletterSubmitted ? (
                    <div className="bg-[#FAF9F5] border border-[#E1D9CC] text-brand-green rounded-lg p-5 text-xs flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                      <span className="font-sans leading-relaxed">{t.newsletterSuccess}</span>
                    </div>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} className="space-y-4 font-sans">
                      <input 
                        type="email" 
                        placeholder={t.newsletterPlaceholder}
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        required
                        className="w-full px-4 py-3.5 bg-white border border-[#E1D9CC] rounded-lg text-xs placeholder:text-neutral-400 focus:outline-[#1A2E26] focus:border-transparent transition-all"
                      />
                      <button 
                        type="submit"
                        className="w-full bg-[#1A2E26] hover:bg-[#C5A059] text-brand-warm-white hover:text-[#1A2E26] border border-[#1A2E26] hover:border-[#C5A059] font-mono text-[10px] uppercase tracking-[0.16em] py-4 rounded-lg transition-all duration-500 shadow-sm cursor-pointer"
                      >
                        {t.newsletterSubmit}
                      </button>
                    </form>
                  )}
                </div>

              </div>
            </section>
          </div>
        )}


        {/* -------------------- B. SHOP LISTINGS -------------------- */}
        {activeView === 'shop' && (
          <div className="max-w-7xl mx-auto px-6 py-12 animate-fade-in font-display">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b border-brand-beige-dark/40 pb-6 gap-4">
              <div>
                <span className="font-mono text-[10px] text-brand-gold tracking-widest font-bold uppercase block mb-1">
                  OFFICIAL DEUTSCHLAND INVENTORY
                </span>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-brand-green">
                  Browse Reinheit Formulas
                </h2>
                <p className="text-xs text-brand-text-muted mt-0.5 max-w-md">
                  Browse through active medical cosmetic categories. Every bottle carries a certified batch identification registration.
                </p>
              </div>

              {/* Minimal Search Field */}
              <div className="w-full md:w-64 font-sans">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-brand-beige-dark rounded"
                />
              </div>
            </div>

            {/* Split Page catalog layout */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              
              {/* Left Sidebar categories panel */}
              <div className="space-y-6">
                <div>
                  <h4 className="font-display font-semibold text-xs text-brand-green uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <SlidersHorizontal className="w-4 h-4 text-brand-gold" />
                    <span>Filter By Product Category</span>
                  </h4>
                  
                  <div className="divide-y divide-brand-beige-dark/30 border border-brand-beige-dark/40 rounded-md overflow-hidden bg-[#FCFBF8] text-xs">
                    {[
                      { id: 'all', label: t.cat_all },
                      { id: 'kit', label: t.cat_kit },
                      { id: 'hair', label: t.cat_hair },
                      { id: 'sun', label: t.cat_sun },
                      { id: 'body', label: t.cat_body },
                      { id: 'deodorant', label: t.cat_deodorant }
                    ].map((categ) => (
                      <button
                        key={categ.id}
                        onClick={() => setSelectedCategory(categ.id)}
                        className={`w-full text-left rtl:text-right px-4 py-3 font-semibold transition-all flex justify-between items-center ${
                          selectedCategory === categ.id 
                            ? 'bg-brand-gold/15 text-brand-green border-l-2 border-brand-gold font-bold' 
                            : 'hover:bg-brand-beige/25 text-brand-text-muted hover:text-brand-green'
                        }`}
                      >
                        <span>{categ.label}</span>
                        {categ.id !== 'all' && (
                          <span className="font-mono text-[10px] text-brand-gold font-bold bg-brand-warm-white px-1.5 py-0.5 rounded border border-brand-beige-dark/30">
                            {products.filter(p => p.category === categ.id).length}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Left Sidebar static info card */}
                <div className="bg-brand-beige/30 p-5 rounded border border-brand-beige-dark/40 text-xs leading-relaxed space-y-3">
                  <h5 className="font-semibold text-brand-green uppercase tracking-wider mb-2">Bavarian Safety Approved</h5>
                  <p className="text-brand-text-muted">Clinically tested according to German Apotheke-Standard safety directives. Manufactured in GMP-compliant ISO certified facilities in urban Munich.</p>
                  <span className="block text-[10px] font-mono text-brand-gold font-bold tracking-widest uppercase">
                    REGULATION GMP 2026
                  </span>
                </div>
              </div>

              {/* Right Side Cards Grid */}
              <div className="lg:col-span-3">
                {filteredProducts.length === 0 ? (
                  <div className="p-12 bg-[#FCFBF8] rounded-md border text-center text-brand-text-muted font-sans text-xs">
                    No active formulas match your search or filter selection. Clear queries to view all listings.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map(product => (
                      <ProductCard 
                        key={product.id}
                        product={product}
                        currentLang={currentLang}
                        onAddToCart={(p) => handleAddToCart(p, 1)}
                        onQuickView={(p) => setSelectedProduct(p)}
                        isItemInCart={cartItems.some(item => item.product.id === product.id)}
                      />
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}


        {/* -------------------- C. ABOUT US / STORY -------------------- */}
        {activeView === 'about' && (
          <div className="max-w-4xl mx-auto px-6 py-16 animate-fade-in font-display">
            <span className="font-mono text-[10px] text-brand-gold tracking-widest font-bold uppercase block mb-1 text-center">
              THE REINHEIT HERITAGE
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-brand-green text-center mb-10">
              {t.aboutTitle}
            </h2>

            <div className="prose text-sm text-brand-text-muted leading-relaxed space-y-6 max-w-none">
              <div className="bg-brand-beige/30 p-6 rounded border-l-4 border-brand-gold text-brand-green font-medium italic">
                &ldquo;True skincare wellness comes not from compiling a thousand complicated chemical fillers, but the absolute science of pure clinical minimalism.&rdquo;
              </div>

              <p>{t.aboutPara1}</p>
              
              {/* Graphic Highlight Banner */}
              <div className="bg-brand-green text-brand-beige p-8 rounded-lg my-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <h4 className="font-display font-medium text-lg text-brand-warm-white">The Bavarian Alps Glacial Sourcing Standard</h4>
                  <p className="text-xs text-brand-beige/70 mt-1">Our basewater glacial purity measures 9.5dH natural mineral hardness, which has been filtered naturally through hundreds of meters of pristine alpine limestone paths over decades.</p>
                </div>
                <span className="font-mono text-xs bg-[#15412D] text-brand-gold border border-brand-gold/30 px-3 py-1.5 rounded uppercase font-bold tracking-widest whitespace-nowrap">
                  ALPINE SOURCE #2
                </span>
              </div>

              <p>{t.aboutPara2}</p>
              <p>{t.aboutPara3}</p>
            </div>
          </div>
        )}


        {/* -------------------- D. CONTACT US -------------------- */}
        {activeView === 'contact' && (
          <div className="max-w-6xl mx-auto px-6 py-16 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              
              {/* Left Column Text details and Address card */}
              <div className="space-y-8 font-sans">
                <div>
                  <span className="font-mono text-[10px] text-brand-gold tracking-widest font-extrabold uppercase block mb-1">
                    CUSTOMER ASSISTANCE OFFICE
                  </span>
                  <h2 className="font-display font-bold text-2xl md:text-3xl text-brand-green">
                    {t.contactTitle}
                  </h2>
                  <p className="text-xs text-brand-text-muted mt-2 leading-relaxed">
                    {t.contactSubtitle}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-4 rtl:space-x-reverse text-xs text-brand-green font-medium bg-[#FAFAF8] p-4 rounded border">
                    <MapPin className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">{t.munichHQ}</p>
                      <p className="text-brand-text-muted font-sans mt-0.5">REINHEIT Premium Care GmbH</p>
                      <p className="text-brand-text-muted">Prinzregentenstraße 12, 80538 München, Germany</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 rtl:space-x-reverse text-xs text-brand-green font-medium bg-[#FAFAF8] p-4 rounded border">
                    <Phone className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">{t.tel}</p>
                      <p className="text-brand-text-muted font-mono mt-0.5">+49 (89) 456-7890</p>
                      <p className="text-[10px] text-brand-text-muted">Monday – Friday: 09:00 - 17:00 CET</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 rtl:space-x-reverse text-xs text-brand-green font-medium bg-[#FAFAF8] p-4 rounded border">
                    <Mail className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">E-mail inquiries</p>
                      <p className="text-brand-text-muted font-mono mt-0.5">apotheke@reinheit-care.de</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column Interactive Input form */}
              <div className="bg-[#FAF9F5] p-8 rounded-lg border border-brand-beige-dark/50 shadow-xs">
                <h4 className="font-display font-semibold text-sm text-brand-green uppercase tracking-wider mb-4 border-b border-brand-beige-dark/40 pb-2">
                  Direct message console
                </h4>

                {contactSubmitted ? (
                  <div className="bg-green-50 border border-green-200 text-green-800 rounded p-4 text-xs font-sans flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>{t.contactFormSuccess}</span>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4 font-sans">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.contactFormName} *</label>
                      <input 
                        type="text" 
                        value={contactName} 
                        onChange={(e) => setContactName(e.target.value)}
                        required
                        className="w-full px-3 py-2 bg-white border border-brand-beige-dark rounded text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.contactFormEmail} *</label>
                      <input 
                        type="email" 
                        value={contactEmail} 
                        onChange={(e) => setContactEmail(e.target.value)}
                        required
                        className="w-full px-3 py-2 bg-white border border-brand-beige-dark rounded text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.contactFormExpDescription} *</label>
                      <textarea 
                        rows={4}
                        value={contactMessage} 
                        onChange={(e) => setContactMessage(e.target.value)}
                        required
                        className="w-full px-3 py-2 bg-white border border-brand-beige-dark rounded text-xs resize-none"
                      />
                    </div>
                    
                    <button 
                      type="submit"
                      className="w-full bg-brand-green hover:bg-brand-gold text-brand-beige hover:text-brand-green font-semibold py-3 rounded text-xs uppercase tracking-wider transition-colors duration-300 shadow-sm"
                    >
                      {t.contactFormSubmit}
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        )}


        {/* -------------------- E. FAQS DETAIL -------------------- */}
        {activeView === 'faq' && (
          <div className="max-w-3xl mx-auto px-6 py-16 animate-fade-in font-display">
            <span className="font-mono text-[10px] text-brand-gold tracking-widest font-bold uppercase block mb-1 text-center">
              APOTHEKE FREQUENT INQUIRIES
            </span>
            <h2 className="font-display font-bold text-3xl text-brand-green text-center mb-10">
              Expert Sourcing & Policies Answers
            </h2>

            <div className="space-y-4 font-sans text-xs">
              {[
                { q: t.faqQ1, a: t.faqA1 },
                { q: t.faqQ2, a: t.faqA2 },
                { q: t.faqQ3, a: t.faqA3 },
                { q: t.faqQ4, a: t.faqA4 }
              ].map((faq, i) => (
                <div key={i} className="bg-brand-beige/25 rounded p-5 border">
                  <h4 className="font-display font-semibold text-sm text-brand-green mb-2">{faq.q}</h4>
                  <p className="text-brand-text-muted leading-relaxed font-sans">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* -------------------- F. COMPLIANT GERMAN IMPRESSUM -------------------- */}
        {activeView === 'impressum' && (
          <div className="max-w-3xl mx-auto px-6 py-16 animate-fade-in font-sans text-xs text-brand-text-muted leading-relaxed space-y-6">
            <h2 className="font-display font-bold text-2xl text-brand-green mb-6 uppercase tracking-wide">
              Impressum (German Law Requirements)
            </h2>
            
            <div>
              <p className="font-bold text-brand-green text-sm mb-2">Angaben gemäß § 5 TMG:</p>
              <p className="font-bold text-brand-green">REINHEIT Premium Care GmbH</p>
              <p>Prinzregentenstraße 12</p>
              <p>80538 München</p>
            </div>

            <div>
              <p className="font-bold text-brand-green text-sm mb-1">Vertreten durch:</p>
              <p>Dr. Marcus Weber (Geschäftsführer / Managing Director)</p>
            </div>

            <div>
              <p className="font-bold text-brand-green text-sm mb-1">Kontakt:</p>
              <p>Telefon: +49 (89) 456-7890</p>
              <p>E-Mail: apotheke@reinheit-care.de</p>
            </div>

            <div>
              <p className="font-bold text-brand-green text-sm mb-1">Registereintrag (Registration Entry):</p>
              <p>Eintragung im Handelsregister.</p>
              <p>Registergericht: Amtsgericht München</p>
              <p>Registernummer: HRB 34620</p>
            </div>

            <div>
              <p className="font-bold text-brand-green text-sm mb-1">Umsatzsteuer-ID (VAT ID):</p>
              <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:</p>
              <p className="font-mono font-bold text-brand-green">DE 123 456 789</p>
            </div>

            <div className="border-t border-brand-beige-dark/30 pt-6 mt-6">
              <p className="font-bold text-brand-green mb-2">Streitschlichtung EU (Online Dispute Resolution):</p>
              <p className="mb-4">Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noreferrer" className="text-brand-gold font-bold underline flex inline-flex items-center gap-1">ec.europa.eu/consumers/odr <ExternalLink className="w-3.5 h-3.5" /></a>.</p>
              <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
            </div>
          </div>
        )}

        {/* -------------------- G. PRIVACY DIRECTIVE -------------------- */}
        {activeView === 'privacy' && (
          <div className="max-w-3xl mx-auto px-6 py-16 animate-fade-in font-sans text-xs text-brand-text-muted leading-relaxed space-y-6">
            <h2 className="font-display font-bold text-2xl text-brand-green mb-6 uppercase tracking-wide">
              Datenschutzerklärung (Privacy Directive)
            </h2>
            <p className="font-bold">Last Updated: June 13, 2026. Compliant with EU GDPR (DSGVO).</p>

            <div>
              <p className="font-bold text-brand-green text-sm mb-1">1. Datenschutz auf einen Blick (General Information)</p>
              <p>Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.</p>
            </div>

            <div>
              <p className="font-bold text-brand-green text-sm mb-1">2. Datenerfassung auf unserer Website (Data Collection)</p>
              <p className="mb-2"><strong>SSL- bzw. TLS-Verschlüsselung:</strong> Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL- bzw. TLS-Verschlüsselung.</p>
              <p>Wenn Sie über den Webshop bestellen, speichern wir Ihre Versand- und Zahlungskoordinaten nur zur Abwicklung des Handelskaufs.</p>
            </div>
          </div>
        )}

        {/* -------------------- H. RETURNS & SHIPPING POLICIES -------------------- */}
        {activeView === 'returns' && (
          <div className="max-w-3xl mx-auto px-6 py-16 animate-fade-in font-sans text-xs text-brand-text-muted leading-relaxed space-y-6">
            <h2 className="font-display font-bold text-2xl text-brand-green mb-6 uppercase tracking-wide">
              {t.refundPolicy}
            </h2>
            
            <div>
              <p className="font-bold text-brand-green text-sm mb-2">30-Tage dermatologische Zufriedenheitsgarantie:</p>
              <p className="mb-4">Wir bei REINHEIT sind von der außergewöhnlich hohen Verträglichkeit und Pflegewirkung unserer Rezepturen überzeugt. Sollten Sie innerhalb von 30 Tagen nach Kauf feststellen, dass ein Produkt nicht mit Ihrer Haut harmoniert, erstatten wir Ihnen den vollen Kaufpreis aus.</p>
              <p className="font-bold text-brand-green mb-1">So funktioniert die Retoure:</p>
              <ul className="list-disc pl-5 rtl:pr-5 space-y-1.5 mt-2">
                <li>Senden Sie eine E-Mail mit Ihrer Bestellnummer an <span className="font-mono text-brand-green font-bold">apotheke@reinheit-care.de</span>.</li>
                <li>Wir senden Ihnen unkompliziert ein kostenfreies DHL-Rücksendeetikett per Mail zu.</li>
                <li>Nach Erhalt und Verifizierung Ihrer Retoure wird die Gutschrift innerhalb von 3 Werktagen über Ihr ursprüngliches Zahlungsmittel verarbeitet.</li>
              </ul>
            </div>
          </div>
        )}

      </main>


      {/* 4. CONVERSION FOOTER WITH LEGAL MENUS */}
      <footer className="bg-brand-green text-[#D4E2DB] pt-16 pb-8 border-t border-brand-green-light">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-xs font-sans">
          
          {/* Col 1 Left: Brand definition and registration code */}
          <div className="space-y-4">
            <span className="font-display font-bold text-2xl text-brand-warm-white tracking-widest">{t.brandName}</span>
            <p className="text-[#A2B3AA] leading-relaxed">
              We define medical care through ultimate purity. Harnessing Bavarian technology and alpine glaciers, REINHEIT guarantees uncompromised skin resilience.
            </p>
            <div className="text-[10px] font-mono text-[#7D9186]">
              <p>REINHEIT Premium Care GmbH</p>
              <p>Munich HRB Registergericht Nr. 34620</p>
              <p>Tax code: DE123456789</p>
            </div>
          </div>

          {/* Col 2 Center-left: Navigation Menus */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs text-brand-gold uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2.5 font-medium">
              <li><button onClick={() => setActiveView('home')} className="hover:text-brand-gold transition-colors">{t.navHome}</button></li>
              <li><button onClick={() => { setActiveView('shop'); setSelectedCategory('all'); }} className="hover:text-brand-gold transition-colors">{t.navShop}</button></li>
              <li><button onClick={() => setActiveView('about')} className="hover:text-brand-gold transition-colors">{t.navAbout}</button></li>
              <li><button onClick={() => setActiveView('contact')} className="hover:text-brand-gold transition-colors">{t.navContact}</button></li>
              <li><button onClick={() => setActiveView('faq')} className="hover:text-brand-gold transition-colors">{t.navFaq}</button></li>
            </ul>
          </div>

          {/* Col 3 Center-right: German compliant Legal directives */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs text-brand-gold uppercase tracking-wider">{t.legalLinks}</h4>
            <ul className="space-y-2.5 font-medium">
              <li><button onClick={() => setActiveView('impressum')} className="hover:text-brand-gold transition-colors">{t.impressum}</button></li>
              <li><button onClick={() => setActiveView('privacy')} className="hover:text-brand-gold transition-colors">{t.privacyPolicy}</button></li>
              <li><button onClick={() => setActiveView('returns')} className="hover:text-brand-gold transition-colors">{t.refundPolicy}</button></li>
              <li><button onClick={() => setActiveView('faq')} className="hover:text-brand-gold transition-colors">{t.shippingPolicy}</button></li>
            </ul>
          </div>

          {/* Col 4 Right: Rapid support lines block */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs text-brand-gold uppercase tracking-wider">{t.munichHQ}</h4>
            <div className="space-y-2.5 leading-relaxed text-[#A2B3AA]">
              <p>Prinzregentenstraße 12, 80538 München, Germany</p>
              <p className="font-mono">Office Tel: +49 (89) 456-7890</p>
              <p>Support e-mail: apotheke@reinheit-care.de</p>
            </div>
            
            {/* Quick WP logo indication */}
            <div className="pt-4 border-t border-[#1C5139] flex items-center gap-1.5 text-[11px] font-semibold text-brand-gold">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              <span>WooCommerce Connected CRM</span>
            </div>
          </div>

        </div>

        {/* Global disclaimer and copyright bar */}
        <div className="max-w-7xl mx-auto px-6 border-t border-[#1A4E36] mt-12 pt-8 text-center text-[10px] text-[#788E83] space-y-2">
          <p>{t.disclaimer}</p>
          <p className="font-medium text-brand-beige/50">{t.copyright}</p>
        </div>
      </footer>


      {/* 5. MODALS & SLIDE-OUT OVERLAYS */}

      {/* A. Dynamic Cart Drawer */}
      <CartDrawer 
        currentLang={currentLang}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        activeCoupon={activeCoupon}
        onApplyCoupon={handleApplyCoupon}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* B. Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal 
          currentLang={currentLang}
          cartItems={cartItems}
          activeCoupon={activeCoupon}
          onClose={() => setIsCheckoutOpen(false)}
          onOrderComplete={handleOrderComplete}
        />
      )}

      {/* C. Order Confirmation Modal */}
      {completedOrder && (
        <OrderConfirmationModal 
          currentLang={currentLang}
          order={completedOrder}
          onClose={() => setCompletedOrder(null)}
        />
      )}

      {/* D. Product Detail / Quickview Modal */}
      {selectedProduct && (
        <ProductDetailModal 
          product={selectedProduct}
          currentLang={currentLang}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(p, qty) => {
            handleAddToCart(p, qty);
            setSelectedProduct(null);
          }}
          isItemInCart={cartItems.some(item => item.product.id === selectedProduct.id)}
        />
      )}

      {/* E. WordPress / WooCommerce interactive merchant management panel */}
      {isAdminOpen && (
        <AdminPanel 
          currentLang={currentLang}
          onClose={() => setIsAdminOpen(false)}
          products={products}
          setProducts={setProducts}
          orders={orders}
          setOrders={setOrders}
          coupons={coupons}
          setCoupons={setCoupons}
          subscribers={subscribers}
        />
      )}

    </div>
  );
}
