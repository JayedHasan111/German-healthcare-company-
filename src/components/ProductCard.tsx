import React from 'react';
import { Star, Eye, ShoppingCart } from 'lucide-react';
import { Product, Language } from '../types';
import { translations } from '../translations';

interface ProductCardProps {
  product: Product;
  currentLang: Language;
  onAddToCart: (p: Product) => void;
  onQuickView: (p: Product) => void;
  isItemInCart: boolean;
  key?: React.Key;
}

export default function ProductCard({
  product,
  currentLang,
  onAddToCart,
  onQuickView,
  isItemInCart
}: ProductCardProps) {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ar';

  const originalPrice = product.originalPrice;
  const saving = originalPrice ? originalPrice - product.price : 0;

  return (
    <div 
      id={`product-card-${product.id}`}
      className="bg-brand-warm-white group rounded-lg overflow-hidden border border-[#E1D9CC]/60 transition-all duration-[600ms] cubic-bezier(0.16, 1, 0.3, 1) hover:border-brand-gold/60 flex flex-col justify-between h-full relative hover:translate-y-[-4px]"
    >
      {/* Top absolute badges */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center pointer-events-none">
        {product.isBestseller ? (
          <span className="bg-[#1A2E26] text-brand-gold font-mono uppercase tracking-[0.15em] text-[9px] font-medium px-2.5 py-1 rounded-sm border border-brand-gold/30 backdrop-blur-xs">
            {t.bestseller}
          </span>
        ) : (
          <div></div>
        )}
        {saving > 0 && (
          <span className="bg-[#C5A059] text-[#1A2E26] font-mono text-[9px] font-semibold px-2.5 py-1 rounded-sm shadow-xs uppercase tracking-wider">
            {t.savePrice} €{saving.toFixed(0)}
          </span>
        ) }
      </div>

      {/* Portrait Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-brand-beige/20 border-b border-[#E1D9CC]/40">
        <img 
          src={product.image} 
          alt={product.name[currentLang]} 
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out-quint"
        />
        
        {/* Subtle hover gradient and overlay button */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-green/80 via-brand-green/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center p-6">
          <button
            onClick={() => onQuickView(product)}
            className="w-full bg-brand-warm-white hover:bg-brand-gold hover:text-brand-green text-brand-green font-mono font-medium text-[10px] uppercase tracking-widest py-3 px-4 rounded-md transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
          >
            {t.quickView || 'FORMULA DETAIL'}
          </button>
        </div>
      </div>

      {/* Editorial spec sheet */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Taxonomy label row */}
          <div className="flex items-center justify-between text-[10px] font-mono font-semibold text-brand-gold tracking-[0.1em] mb-3 uppercase">
            <span>{product.sku}</span>
            <span className="bg-brand-beige/40 px-2 py-0.5 rounded text-brand-green border border-[#E1D9CC]/50">
              {product.size}
            </span>
          </div>

          {/* Master Display Title */}
          <h3 className="font-display font-medium text-lg text-brand-green hover:text-brand-gold transition-colors duration-300 mb-2 leading-snug">
            <button onClick={() => onQuickView(product)} className="text-left rtl:text-right w-full font-display">
              {product.name[currentLang]}
            </button>
          </h3>

          {/* Luxury Formula description tagline */}
          <p className="text-xs text-brand-text-muted leading-relaxed line-clamp-2 min-h-[2.5rem] mb-4">
            {product.tagline[currentLang]}
          </p>
        </div>

        {/* Quality rating and purchase gate */}
        <div className="border-t border-[#E1D9CC]/30 pt-4">
          <div className="flex items-center space-x-1.5 rtl:space-x-reverse mb-4">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-3 h-3 fill-current ${i < Math.floor(product.rating) ? 'text-brand-gold' : 'text-gray-200'}`} />
              ))}
            </div>
            <span className="text-[10px] font-mono font-bold text-[#1A2E26] ml-1">
              {product.rating}
            </span>
            <span className="text-[10px] text-brand-text-muted font-sans font-medium">
              ({product.reviewsCount} CERTIFIED)
            </span>
          </div>

          {/* Price index and buy control */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col">
              {originalPrice && (
                <span className="text-[10px] font-mono text-brand-text-muted/70 line-through">
                  €{originalPrice.toFixed(2)}
                </span>
              )}
              <span className="text-lg font-display font-medium text-brand-green">
                €{product.price.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => onAddToCart(product)}
              disabled={product.stock === 0}
              className={`flex-1 md:flex-none px-4 py-2.5 rounded-md font-mono text-[10px] uppercase tracking-[0.1em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center gap-2 cursor-pointer border ${
                product.stock === 0
                  ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                  : isItemInCart
                  ? 'bg-brand-gold text-brand-green border-brand-gold hover:bg-brand-green hover:text-brand-warm-white hover:border-brand-green'
                  : 'bg-brand-green text-brand-beige border-brand-green hover:bg-brand-gold hover:text-brand-green hover:border-brand-gold'
              }`}
            >
              <ShoppingCart className="w-3 h-3" />
              <span>{product.stock === 0 ? t.outOfStock : isItemInCart ? t.addedToCart : t.addToCart}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
