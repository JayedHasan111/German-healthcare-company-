import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, Lock, RotateCw } from 'lucide-react';
import { CartItem, Language, Coupon, Order } from '../types';
import { translations } from '../translations';

interface CheckoutModalProps {
  currentLang: Language;
  cartItems: CartItem[];
  activeCoupon: Coupon | null;
  onClose: () => void;
  onOrderComplete: (order: Order) => void;
}

export default function CheckoutModal({
  currentLang,
  cartItems,
  activeCoupon,
  onClose,
  onOrderComplete
}: CheckoutModalProps) {
  const t = translations[currentLang];

  // Form Fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('DE');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderNotes, setOrderNotes] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);

  // Price calculations
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountMultiplier = activeCoupon ? activeCoupon.discountPercent / 100 : 0;
  const discountAmount = subtotal * discountMultiplier;
  const shippingFee = (subtotal - discountAmount) >= 50 || subtotal === 0 ? 0 : 4.90;
  const grandTotal = subtotal - discountAmount + shippingFee;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setIsProcessing(true);

    // Simulate merchant processing / secure bank transit latency
    setTimeout(() => {
      const randomOrderId = Math.floor(100000 + Math.random() * 900000).toString();
      
      const orderData: Order = {
        id: randomOrderId,
        customerName: `${firstName} ${lastName}`,
        email: emailAddress,
        phone: phoneNumber,
        address: streetAddress,
        city: city,
        zipCode: postalCode,
        country: country === 'DE' ? 'Germany' : country === 'AT' ? 'Austria' : country === 'CH' ? 'Switzerland' : country === 'AE' ? 'United Arab Emirates' : 'Saudi Arabia',
        items: cartItems.map(item => ({
          productId: item.product.id,
          productName: item.product.name[currentLang],
          quantity: item.quantity,
          price: item.product.price
        })),
        subtotal: subtotal,
        discount: discountAmount,
        shipping: shippingFee,
        total: grandTotal,
        status: 'pending',
        date: new Date().toISOString().split('T')[0],
        paymentMethod: paymentMethod === 'card' ? 'Visa/Mastercard' : paymentMethod === 'sofort' ? 'SOFORT Banking' : paymentMethod === 'giropay' ? 'Giropay' : 'PayPal'
      };

      setIsProcessing(false);
      onOrderComplete(orderData);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 bg-brand-charcoal/85 z-[70] overflow-y-auto flex items-center justify-center p-4 backdrop-blur-sm font-sans">
      <div className="bg-brand-warm-white w-full max-w-5xl rounded-lg shadow-2xl border border-brand-beige-dark/50 overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Left Side: Billing Form Sheet */}
        <div className="w-full md:w-3/5 p-8 overflow-y-auto max-h-[50vh] md:max-h-[85vh]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display font-bold text-lg text-brand-green uppercase tracking-wide">
              {t.checkoutTitle}
            </h3>
            <button 
              onClick={onClose}
              className="text-brand-text-muted hover:text-brand-green p-1 transition-colors md:hidden"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmitOrder} className="space-y-6">
            {/* Delivery address details group */}
            <div>
              <h4 className="font-display font-semibold text-xs text-brand-green uppercase tracking-wider mb-4 border-b border-brand-beige-dark/40 pb-2">
                {t.billingDetails}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.firstName} *</label>
                  <input 
                    type="text" 
                    value={firstName} 
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs"
                    disabled={isProcessing}
                    placeholder="e.g. Hans"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.lastName} *</label>
                  <input 
                    type="text" 
                    value={lastName} 
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs"
                    disabled={isProcessing}
                    placeholder="e.g. Müller"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.emailAddress} *</label>
                  <input 
                    type="email" 
                    value={emailAddress} 
                    onChange={(e) => setEmailAddress(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs"
                    disabled={isProcessing}
                    placeholder="hans@example.de"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.phoneNumber} *</label>
                  <input 
                    type="tel" 
                    value={phoneNumber} 
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs"
                    disabled={isProcessing}
                    placeholder="e.g. +49 170 1234567"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.streetAddress} *</label>
                <input 
                  type="text" 
                  value={streetAddress} 
                  onChange={(e) => setStreetAddress(e.target.value)}
                  required
                  placeholder="e.g. Maximilianstraße 15"
                  className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs"
                  disabled={isProcessing}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.postalCode} *</label>
                  <input 
                    type="text" 
                    value={postalCode} 
                    onChange={(e) => setPostalCode(e.target.value)}
                    required
                    placeholder="80333"
                    className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs"
                    disabled={isProcessing}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.city} *</label>
                  <input 
                    type="text" 
                    value={city} 
                    onChange={(e) => setCity(e.target.value)}
                    required
                    placeholder="München"
                    className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs"
                    disabled={isProcessing}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.country} *</label>
                  <select 
                    value={country} 
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs h-9"
                    disabled={isProcessing}
                  >
                    <option value="DE">{t.germany}</option>
                    <option value="AT">{t.austria}</option>
                    <option value="CH">{t.switzerland}</option>
                    <option value="AE">{t.unitedArabEmirates}</option>
                    <option value="SA">{t.saudiArabia}</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-[10px] font-mono font-bold text-brand-text-muted uppercase mb-1">{t.orderNotes}</label>
                <textarea 
                  rows={2}
                  value={orderNotes} 
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="e.g. Ring bell at ground floor."
                  className="w-full px-3 py-2 bg-white border border-brand-beige-dark/60 rounded text-xs resize-none"
                  disabled={isProcessing}
                />
              </div>
            </div>

            {/* Payment channel methods choice */}
            <div>
              <h4 className="font-display font-semibold text-xs text-brand-green uppercase tracking-wider mb-4 border-b border-brand-beige-dark/40 pb-2">
                {t.paymentMethod}
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <label className={`border p-3.5 rounded flex flex-col items-center justify-center gap-1.5 cursor-pointer text-center select-none transition-all duration-300 ${
                  paymentMethod === 'card' 
                    ? 'border-brand-gold bg-brand-gold/10 text-brand-green text-xs font-bold' 
                    : 'border-brand-beige-dark/50 hover:bg-brand-beige/25 text-brand-text-muted text-xs'
                }`}>
                  <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="hidden" />
                  <CreditCard className="w-4 h-4" />
                  <span>Kreditkarte</span>
                </label>

                <label className={`border p-3.5 rounded flex flex-col items-center justify-center gap-1.5 cursor-pointer text-center select-none transition-all duration-300 ${
                  paymentMethod === 'sofort' 
                    ? 'border-brand-gold bg-brand-gold/10 text-brand-green text-xs font-bold' 
                    : 'border-brand-beige-dark/50 hover:bg-brand-beige/25 text-brand-text-muted text-xs'
                }`}>
                  <input type="radio" name="payment" value="sofort" checked={paymentMethod === 'sofort'} onChange={() => setPaymentMethod('sofort')} className="hidden" />
                  <Lock className="w-4 h-4" />
                  <span>SOFORT</span>
                </label>

                <label className={`border p-3.5 rounded flex flex-col items-center justify-center gap-1.5 cursor-pointer text-center select-none transition-all duration-300 ${
                  paymentMethod === 'giropay' 
                    ? 'border-brand-gold bg-brand-gold/10 text-brand-green text-xs font-bold' 
                    : 'border-brand-beige-dark/50 hover:bg-brand-beige/25 text-brand-text-muted text-xs'
                }`}>
                  <input type="radio" name="payment" value="giropay" checked={paymentMethod === 'giropay'} onChange={() => setPaymentMethod('giropay')} className="hidden" />
                  <ShieldCheck className="w-4 h-4" />
                  <span>Giropay</span>
                </label>

                <label className={`border p-3.5 rounded flex flex-col items-center justify-center gap-1.5 cursor-pointer text-center select-none transition-all duration-300 ${
                  paymentMethod === 'paypal' 
                    ? 'border-brand-gold bg-brand-gold/10 text-brand-green text-xs font-bold' 
                    : 'border-brand-beige-dark/50 hover:bg-brand-beige/25 text-brand-text-muted text-xs'
                }`}>
                  <input type="radio" name="payment" value="paypal" checked={paymentMethod === 'paypal'} onChange={() => setPaymentMethod('paypal')} className="hidden" />
                  <Lock className="w-4 h-4" />
                  <span>PayPal</span>
                </label>
              </div>
            </div>

            {/* Submit Trigger in loading simulation state */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-brand-green hover:bg-brand-gold text-brand-beige hover:text-brand-green py-3.5 rounded-md font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 shadow-md"
            >
              {isProcessing ? (
                <>
                  <RotateCw className="w-4 h-4 animate-spin text-brand-gold" />
                  <span>{t.processingPayment}</span>
                </>
              ) : (
                <span>{t.placeOrder} (€{grandTotal.toFixed(2)})</span>
              )}
            </button>
          </form>
        </div>

        {/* Right Side: Solid Order summary list */}
        <div className="w-full md:w-2/5 p-8 bg-brand-beige/40 border-t md:border-t-0 md:border-l border-brand-beige-dark/50 flex flex-col justify-between overflow-y-auto max-h-[40vh] md:max-h-[85vh]">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-display font-semibold text-xs text-brand-green uppercase tracking-wider">
                {t.invoiceSummary}
              </h4>
              <button 
                onClick={onClose}
                className="text-brand-text-muted hover:text-brand-green p-1 transition-colors hidden md:block"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="divide-y divide-brand-beige-dark/40 mb-6">
              {cartItems.map((item, index) => (
                <div key={index} className="py-3 flex justify-between items-center text-xs text-brand-green font-medium">
                  <div className="flex items-center space-x-2.5 rtl:space-x-reverse min-w-0">
                    <img className="w-10 h-10 object-cover rounded border" src={item.product.image} alt={item.product.name[currentLang]} />
                    <div className="truncate">
                      <span className="block font-bold truncate">{item.product.name[currentLang]}</span>
                      <span className="block text-[10px] text-brand-text-muted font-mono">{item.product.size} &bull; x{item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-mono font-bold">€{(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Calculations summaries */}
            <div className="space-y-2 border-t border-brand-beige-dark/40 pt-4 text-xs font-semibold text-brand-text-muted">
              <div className="flex justify-between">
                <span>{t.cartSubtotal}</span>
                <span className="font-mono">€{subtotal.toFixed(2)}</span>
              </div>
              
              {activeCoupon && (
                <div className="flex justify-between text-green-800">
                  <span>{t.cartDiscount}</span>
                  <span className="font-mono">-€{discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>{t.cartShipping}</span>
                <span className="font-mono">
                  {shippingFee === 0 ? (
                    <span className="text-green-800 uppercase">{t.cartShippingFree}</span>
                  ) : (
                    `€${shippingFee.toFixed(2)}`
                  )}
                </span>
              </div>

              <div className="flex justify-between text-brand-green font-display font-medium text-sm pt-3 border-t border-brand-beige-dark/30">
                <span className="font-bold">{t.cartTotal}</span>
                <span className="font-bold font-mono text-base">€{grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-brand-beige-dark/40 text-[10px] text-brand-text-muted text-center space-y-2">
            <p className="flex items-center justify-center gap-1.5 font-bold text-brand-green">
              <ShieldCheck className="w-5 h-5 text-brand-gold" />
              <span>{t.guarantees}</span>
            </p>
            <p className="font-mono leading-relaxed uppercase tracking-wider">
              REGISTRATION ID: DE34620B-7492
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
