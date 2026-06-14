import React, { useState } from 'react';
import { X, Star, Shield, Clock, RotateCcw, AlertTriangle, Plus, Minus, ShoppingCart } from 'lucide-react';
import { Product, Language } from '../types';
import { translations } from '../translations';

interface ProductDetailModalProps {
  product: Product;
  currentLang: Language;
  onClose: () => void;
  onAddToCart: (p: Product, quantity: number) => void;
  isItemInCart: boolean;
}

export default function ProductDetailModal({
  product,
  currentLang,
  onClose,
  onAddToCart,
  isItemInCart
}: ProductDetailModalProps) {
  const t = translations[currentLang];
  const [activeTab, setActiveTab] = useState<'info' | 'ingredients' | 'usage'>('info');
  const [activeImage, setActiveImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);

  const handleQtyChange = (val: number) => {
    if (val < 1 || val > product.stock) return;
    setQuantity(val);
  };

  const handleAdd = () => {
    onAddToCart(product, quantity);
  };

  return (
    <div className="fixed inset-0 bg-brand-charcoal/80 z-[60] overflow-y-auto flex items-center justify-center p-4 backdrop-blur-md">
      <div className="bg-brand-warm-white w-full max-w-4xl rounded-xl shadow-[0_24px_60px_-15px_rgba(26,46,38,0.3)] border border-[#E1D9CC] overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:max-h-none">
        
        {/* Left Side: Product Image Display with gallery selection */}
        <div className="w-full md:w-1/2 p-8 bg-brand-beige/10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E1D9CC]/50">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-white border border-[#E1D9CC]/30 shadow-sm flex items-center justify-center">
            <img 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
              src={activeImage} 
              alt={product.name[currentLang]} 
            />
            {product.isBestseller && (
              <span className="absolute top-4 left-4 bg-brand-green text-brand-gold font-mono uppercase tracking-[0.12em] text-[8px] font-semibold px-2.5 py-1 rounded shadow-xs">
                {t.bestseller}
              </span>
            )}
          </div>

          {/* Gallery Thumbnails */}
          {product.imageGallery && product.imageGallery.length > 1 ? (
            <div className="flex gap-3 mt-4 overflow-x-auto py-1">
              {product.imageGallery.map((imgUrl, index) => (
                <button 
                  key={index}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-16 h-16 rounded overflow-hidden border transition-all duration-300 ${
                    activeImage === imgUrl 
                      ? 'border-brand-gold ring-1 ring-brand-gold/60' 
                      : 'border-[#E1D9CC] hover:border-brand-gold'
                  }`}
                >
                  <img className="w-full h-full object-cover" src={imgUrl} alt={`Gallery-${index}`} />
                </button>
              ))}
            </div>
          ) : (
            <div id="no-gallery-spacer" className="h-4"></div>
          )}

          {/* Core Trust Badges Stack inside Detail view */}
          <div className="hidden md:block mt-6 border-t border-[#E1D9CC]/40 pt-6">
            <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-mono tracking-[0.08em] text-[#556B60] font-semibold">
              <div className="flex flex-col items-center">
                <Shield className="w-4 h-4 text-brand-gold mb-1.5 stroke-[1.25]" />
                <span>HYPOALLERGEN</span>
              </div>
              <div className="flex flex-col items-center border-x border-[#E1D9CC]/40">
                <Clock className="w-4 h-4 text-brand-gold mb-1.5 stroke-[1.25]" />
                <span>48H EFFECT</span>
              </div>
              <div className="flex flex-col items-center">
                <RotateCcw className="w-4 h-4 text-brand-gold mb-1.5 stroke-[1.25]" />
                <span>30D RETURNS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Care Info Panel */}
        <div className="w-full md:w-1/2 p-8 md:p-10 overflow-y-auto max-h-[60vh] md:max-h-[85vh] flex flex-col justify-between">
          <div>
            {/* Close trigger row */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="font-mono text-[9px] font-semibold text-brand-gold tracking-[0.16em] uppercase block mb-1.5">
                  {product.sku} • ORIGINAL GEPRÜFT
                </span>
                <h2 className="font-display font-medium text-2xl text-brand-green leading-tight">
                  {product.name[currentLang]}
                </h2>
              </div>
              <button 
                onClick={onClose}
                className="text-brand-text-muted hover:text-brand-green p-1.5 transition-colors rounded-full hover:bg-brand-beige"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Ratings Summary */}
            <div className="flex items-center space-x-1.5 rtl:space-x-reverse mb-4">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 fill-current ${i < Math.floor(product.rating) ? 'text-brand-gold' : 'text-gray-200'}`} />
                ))}
              </div>
              <span className="text-sm font-mono font-bold text-brand-green">
                {product.rating}
              </span>
              <span className="text-xs text-brand-text-muted font-sans">
                ({product.reviewsCount} {t.verifiedBuyer})
              </span>
            </div>

            {/* Price section detailing savings */}
            <div className="bg-brand-beige/30 p-4 rounded-md border border-brand-beige-dark/30 mb-6 flex justify-between items-center">
              <div>
                {product.originalPrice && (
                  <span className="text-xs text-brand-text-muted line-through font-mono block">
                    €{product.originalPrice.toFixed(2)}
                  </span>
                )}
                <span className="text-2xl font-display font-bold text-brand-green block">
                  €{product.price.toFixed(2)}
                </span>
              </div>
              <span className="bg-brand-green/10 text-brand-green text-[10px] font-bold px-2 py-1 rounded font-mono uppercase tracking-wider">
                {product.size}
              </span>
            </div>

            {/* Copy Describing Formula */}
            <div className="text-sm text-brand-text-muted leading-relaxed mb-6">
              {product.description[currentLang]}
            </div>

            {/* Informational Tabs */}
            <div className="border-b border-brand-beige-dark/50 flex space-x-6 rtl:space-x-reverse text-xs font-semibold mb-4">
              <button
                onClick={() => setActiveTab('info')}
                className={`pb-2 transition-all border-b-2 uppercase tracking-wider ${
                  activeTab === 'info' 
                    ? 'border-brand-gold text-brand-green font-bold' 
                    : 'border-transparent text-brand-text-muted hover:text-brand-green'
                }`}
              >
                {t.clinicalBenefits}
              </button>
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`pb-2 transition-all border-b-2 uppercase tracking-wider ${
                  activeTab === 'ingredients' 
                    ? 'border-brand-gold text-brand-green font-bold' 
                    : 'border-transparent text-brand-text-muted hover:text-brand-green'
                }`}
              >
                {t.ingredients}
              </button>
              <button
                onClick={() => setActiveTab('usage')}
                className={`pb-2 transition-all border-b-2 uppercase tracking-wider ${
                  activeTab === 'usage' 
                    ? 'border-brand-gold text-brand-green font-bold' 
                    : 'border-transparent text-brand-text-muted hover:text-brand-green'
                }`}
              >
                {t.howToUse}
              </button>
            </div>

            {/* Tab Body */}
            <div className="min-h-32 mb-8">
              {activeTab === 'info' && (
                <ul className="space-y-2">
                  {product.benefits[currentLang].map((benefit, i) => (
                    <li key={i} className="text-xs text-brand-text-muted flex items-start space-x-2.5 rtl:space-x-reverse">
                      <span className="text-brand-gold font-bold mt-0.5">•</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'ingredients' && (
                <div className="space-y-3">
                  <div className="p-3 bg-brand-warm-white rounded border border-brand-beige-dark/30 text-xs text-brand-text-muted leading-relaxed">
                    <span className="font-bold text-brand-green block mb-1">{t.originalFormula}:</span>
                    {product.ingredients[currentLang]}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {product.ingredientsList[currentLang].map((item, i) => (
                      <span key={i} className="bg-brand-beige border border-brand-beige-dark/40 text-brand-green text-[10px] font-medium font-mono px-2 py-1 rounded">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'usage' && (
                <p className="text-xs text-brand-text-muted leading-relaxed">
                  {product.usage[currentLang]}
                </p>
              )}
            </div>
          </div>

          {/* Trigger Panel for Adding to Shopping cart */}
          <div className="border-t border-brand-beige-dark/30 pt-6 mt-auto">
            {product.stock <= 30 && (
              <div className="mb-4 flex items-center space-x-2 rtl:space-x-reverse text-[11px] text-amber-700 font-semibold bg-amber-50 p-2.5 rounded border border-amber-200">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>LIMITED RUN ONLY IN STOCK - {product.stock} units remaining.</span>
              </div>
            )}
            
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-brand-beige-dark rounded-md bg-white">
                <button 
                  onClick={() => handleQtyChange(quantity - 1)}
                  className="px-3 py-2 text-brand-text-muted hover:text-brand-green transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-3 font-mono text-xs font-bold text-brand-green">
                  {quantity}
                </span>
                <button 
                  onClick={() => handleQtyChange(quantity + 1)}
                  className="px-3 py-2 text-brand-text-muted hover:text-brand-green transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>

              <button
                onClick={handleAdd}
                disabled={product.stock === 0}
                className="flex-1 bg-brand-green hover:bg-brand-gold text-brand-beige hover:text-brand-green transition-all duration-300 font-semibold py-3 px-6 rounded-md text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{product.stock === 0 ? t.outOfStock : t.addToCart}</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
