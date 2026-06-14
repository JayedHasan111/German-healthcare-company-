import React from 'react';
import { CheckCircle, Truck, MapPin, Printer, ShoppingCart, Calendar } from 'lucide-react';
import { Order, Language } from '../types';
import { translations } from '../translations';

interface OrderConfirmationProps {
  currentLang: Language;
  order: Order;
  onClose: () => void;
}

export default function OrderConfirmationModal({
  currentLang,
  order,
  onClose
}: OrderConfirmationProps) {
  const t = translations[currentLang];

  const handlePrint = () => {
    window.print();
  };

  // Add 3 days for estimated Bavarian Express shipping delivery slot
  const deliveryDateEst = () => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toDateString();
  };

  return (
    <div className="fixed inset-0 bg-brand-charcoal/90 z-[80] overflow-y-auto flex items-center justify-center p-4 backdrop-blur-sm font-sans">
      <div className="bg-brand-warm-white w-full max-w-2xl rounded-lg shadow-2xl border border-brand-beige-dark/50 overflow-hidden animate-slide-up">
        
        {/* Top visual green header with confirmation checks */}
        <div className="bg-brand-green text-brand-beige p-8 text-center border-b border-brand-green-light">
          <div className="mx-auto w-16 h-16 bg-brand-gold text-brand-green rounded-full flex items-center justify-center mb-4 shadow-md animate-bounce">
            <CheckCircle className="w-9 h-9 stroke-[1.8]" />
          </div>
          <h2 className="font-display font-medium text-xl md:text-2xl text-brand-warm-white leading-tight mb-2">
            {t.orderSuccessTitle}
          </h2>
          <p className="text-xs text-brand-beige/75 max-w-md mx-auto leading-relaxed">
            {t.orderSuccessDesc}
          </p>
        </div>

        {/* Order Core Logistics */}
        <div className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-brand-beige/30 p-4 rounded border border-brand-beige-dark/30 flex items-start space-x-3.5 rtl:space-x-reverse text-xs">
              <Calendar className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
              <div>
                <span className="block font-mono text-[9px] text-brand-text-muted uppercase tracking-widest mb-1">
                  {t.orderNumber}
                </span>
                <span className="block font-mono font-bold text-brand-green text-sm">
                  #{order.id}
                </span>
                <span className="block text-brand-text-muted mt-1 font-mono">{order.date}</span>
              </div>
            </div>

            <div className="bg-brand-beige/30 p-4 rounded border border-brand-beige-dark/30 flex items-start space-x-3.5 rtl:space-x-reverse text-xs">
              <Truck className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
              <div>
                <span className="block font-mono text-[9px] text-brand-text-muted uppercase tracking-widest mb-1">
                  {t.estDelivery}
                </span>
                <span className="block font-bold text-brand-green text-sm">
                  {deliveryDateEst()}
                </span>
                <span className="block text-brand-text-muted mt-1">
                  DHL Express Aviation Airway
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Location outline */}
          <div className="border border-brand-beige-dark/40 rounded p-4 text-xs font-medium text-brand-green bg-[#FCFBF8]">
            <h4 className="flex items-center gap-1.5 font-display font-semibold uppercase tracking-wider mb-2 text-brand-gold">
              <MapPin className="w-4 h-4 text-brand-gold" />
              <span>{t.deliveryAddress}</span>
            </h4>
            <div className="text-brand-text-muted leading-relaxed font-sans">
              <p className="font-bold text-brand-green">{order.customerName}</p>
              <p>{order.address}</p>
              <p>{order.zipCode} {order.city}</p>
              <p className="font-semibold">{order.country}</p>
              <p className="font-mono text-[10px] mt-1.5">Tel: {order.phone}</p>
            </div>
          </div>

          {/* Invoice Summary listing */}
          <div className="border border-brand-beige-dark/30 rounded overflow-hidden">
            <div className="bg-brand-beige/40 px-4 py-2.5 border-b border-brand-beige-dark/30 font-display font-semibold text-xs text-brand-green uppercase tracking-wider">
              {t.invoiceSummary}
            </div>
            
            <div className="divide-y divide-brand-beige-dark/20 max-h-40 overflow-y-auto">
              {order.items.map((item, idx) => (
                <div key={idx} className="p-3 flex justify-between items-center text-xs text-brand-green">
                  <span>{item.productName} <span className="font-mono font-bold text-brand-gold">x{item.quantity}</span></span>
                  <span className="font-mono">€{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Calculations summaries */}
            <div className="bg-[#FAF9F5] p-4 text-xs border-t border-brand-beige-dark/30 space-y-1 text-brand-text-muted font-medium">
              <div className="flex justify-between">
                <span>{t.cartSubtotal}</span>
                <span className="font-mono">€{order.subtotal.toFixed(2)}</span>
              </div>
              
              {order.discount > 0 && (
                <div className="flex justify-between text-green-800">
                  <span>{t.cartDiscount}</span>
                  <span className="font-mono">-€{order.discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>{t.cartShipping}</span>
                <span className="font-mono">
                  {order.shipping === 0 ? (
                    <span className="text-green-800 font-bold uppercase">{t.cartShippingFree}</span>
                  ) : (
                    `€${order.shipping.toFixed(2)}`
                  )}
                </span>
              </div>

              <div className="flex justify-between text-brand-green font-display font-medium text-sm pt-2.5 border-t border-brand-beige-dark/20">
                <span className="font-bold">Total Bill Paid</span>
                <span className="font-bold font-mono text-base text-brand-green">€{order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Actions Panel */}
          <div className="flex gap-4">
            <button
              onClick={handlePrint}
              className="bg-brand-beige hover:bg-brand-gold border border-brand-beige-dark/60 text-brand-green font-semibold py-3 px-4 rounded-md text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300"
            >
              <Printer className="w-4 h-4" />
              <span>Print invoice</span>
            </button>

            <button
              onClick={onClose}
              className="flex-1 bg-brand-green hover:bg-brand-gold text-brand-beige hover:text-brand-green font-semibold py-3 rounded-md text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300 shadow-md"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{t.backToShop}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
