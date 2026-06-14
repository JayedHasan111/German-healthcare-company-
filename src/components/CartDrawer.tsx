import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, ArrowLeft, Tag, CheckCircle2 } from 'lucide-react';
import { CartItem, Language, Coupon } from '../types';
import { translations } from '../translations';

interface CartDrawerProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (pId: string, newQty: number) => void;
  onRemoveItem: (pId: string) => void;
  activeCoupon: Coupon | null;
  onApplyCoupon: (code: string) => boolean;
  onProceedToCheckout: () => void;
}

export default function CartDrawer({
  currentLang,
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  activeCoupon,
  onApplyCoupon,
  onProceedToCheckout
}: CartDrawerProps) {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ar';

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccessMes, setCouponSuccessMes] = useState('');

  if (!isOpen) return null;

  // Price calculations
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountMultiplier = activeCoupon ? activeCoupon.discountPercent / 100 : 0;
  const discountAmount = subtotal * discountMultiplier;
  const shippingFee = (subtotal - discountAmount) >= 50 || subtotal === 0 ? 0 : 4.90;
  const grandTotal = subtotal - discountAmount + shippingFee;

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    const success = onApplyCoupon(couponInput.trim());
    if (success) {
      setCouponSuccessMes(t.couponSuccess);
      setCouponError('');
    } else {
      setCouponError(t.couponInvalid);
      setCouponSuccessMes('');
    }
    setCouponInput('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-brand-charcoal/60 backdrop-blur-xs transition-opacity duration-500 animate-fade-in"
      />

      {/* Slide Container */}
      <div className={`absolute top-0 bottom-0 max-w-md w-full bg-brand-warm-white shadow-2xl flex flex-col justify-between transition-all duration-500 ${
        isRtl ? 'left-0 animate-slide-up md:animate-none' : 'right-0 animate-slide-up'
      }`}>
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-brand-beige-dark/40 flex items-center justify-between bg-brand-beige/50">
          <div className="flex items-center space-x-2.5 rtl:space-x-reverse text-brand-green">
            <ShoppingBag className="w-5 h-5 text-brand-gold" />
            <h3 className="font-display font-semibold text-base">{t.cartTitle}</h3>
            <span className="bg-brand-green text-brand-beige font-mono text-xs px-2.5 py-0.5 rounded-full font-bold">
              {cartItems.length}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="text-brand-text-muted hover:text-brand-green p-1 transition-colors rounded-full hover:bg-brand-beige"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Drawer Body: Products Scroll */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center py-12">
              <ShoppingBag className="w-16 h-16 text-brand-beige-dark mb-4 stroke-[1.2]" />
              <p className="text-sm font-semibold text-brand-green mb-2">{t.cartEmpty}</p>
              <button 
                onClick={onClose}
                className="text-xs text-brand-gold hover:text-brand-green underline font-semibold uppercase tracking-wider"
              >
                {t.continueShopping}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-start space-x-4 rtl:space-x-reverse bg-white p-3 rounded border border-brand-beige-dark/30 shadow-xs"
                >
                  <img 
                    className="w-16 h-16 object-cover rounded border border-brand-beige-dark/30" 
                    src={item.product.image} 
                    alt={item.product.name[currentLang]} 
                  />
                  <div className="flex-1 min-w-0">
                    <span className="block text-[9px] font-mono font-bold text-brand-gold uppercase tracking-wider">
                      {item.product.sku}
                    </span>
                    <h4 className="font-display font-medium text-xs text-brand-green truncate">
                      {item.product.name[currentLang]}
                    </h4>
                    <span className="text-[10px] text-brand-text-muted block font-mono">
                      {item.product.size}
                    </span>
                    <span className="font-mono text-xs font-bold text-brand-green block mt-1">
                      €{(item.product.price * item.quantity).toFixed(2)}
                    </span>

                    {/* Quantity Selector inside cart item */}
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="flex items-center border border-brand-beige-dark/50 rounded bg-[#FAF9F5]">
                        <button 
                          onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-brand-text-muted hover:text-brand-green"
                        >
                          <Minus className="w-2.5 h-2.5" />
                        </button>
                        <span className="px-2 font-mono text-[11px] font-bold text-brand-green">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-brand-text-muted hover:text-brand-green"
                        >
                          <Plus className="w-2.5 h-2.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-brand-text-muted hover:text-red-700 p-1 rounded"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer: Price calculations and Actions */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-brand-beige-dark/50 bg-[#FAF9F5] space-y-4">
            
            {/* Dynamic Coupon Area */}
            <div className="border-b border-brand-beige-dark/30 pb-4">
              {activeCoupon ? (
                <div className="bg-green-50 border border-green-200 text-green-800 rounded p-3 text-xs flex items-center justify-between">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse font-medium">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>{t.couponSuccess} ({activeCoupon.code} • -{activeCoupon.discountPercent}%)</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCouponSubmit} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder={t.couponPlaceholder}
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs bg-white border border-brand-beige-dark/50 rounded uppercase font-mono font-bold"
                  />
                  <button 
                    type="submit"
                    className="bg-brand-green hover:bg-brand-gold text-brand-beige hover:text-brand-green font-semibold px-4 py-2 rounded text-xs uppercase tracking-wider transition-colors duration-300"
                  >
                    {t.couponApply}
                  </button>
                </form>
              )}
              {couponError && (
                <p className="text-[10px] text-red-700 font-semibold mt-1.5">{couponError}</p>
              )}
            </div>

            {/* Price Calculations Index */}
            <div className="space-y-1.5 text-xs text-brand-text-muted font-medium">
              <div className="flex justify-between">
                <span>{t.cartSubtotal}</span>
                <span className="font-mono">€{subtotal.toFixed(2)}</span>
              </div>
              
              {activeCoupon && (
                <div className="flex justify-between text-green-800">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {t.cartDiscount} ({activeCoupon.discountPercent}%)
                  </span>
                  <span className="font-mono">-€{discountAmount.toFixed(2)}</span>
                </div>
              )}
              
              <div className="flex justify-between">
                <span>{t.cartShipping}</span>
                <span className="font-mono">
                  {shippingFee === 0 ? (
                    <span className="text-green-800 font-bold uppercase">{t.cartShippingFree}</span>
                  ) : (
                    `€${shippingFee.toFixed(2)}`
                  )}
                </span>
              </div>

              {shippingFee > 0 && (
                <p className="text-[10px] text-brand-gold italic mt-0.5">
                  *Unlock COMPLIMENTARY shipping for orders above €50.00
                </p>
              )}

              <div className="flex justify-between text-brand-green font-display font-medium text-sm pt-2.5 border-t border-brand-beige-dark/20">
                <span className="font-bold">{t.cartTotal}</span>
                <span className="font-bold font-mono">€{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Action Trigger */}
            <button
              onClick={onProceedToCheckout}
              className="w-full bg-brand-green hover:bg-brand-gold text-brand-beige hover:text-brand-green py-3.5 rounded-md font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 shadow-md scale-100 active:scale-98"
            >
              <span>{t.cartCheckout}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
