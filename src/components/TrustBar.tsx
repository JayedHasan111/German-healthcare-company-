import React from 'react';
import { ShieldCheck, Award, Leaf, Truck } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface TrustBarProps {
  currentLang: Language;
}

export default function TrustBar({ currentLang }: TrustBarProps) {
  const t = translations[currentLang];

  const items = [
    {
      icon: Award,
      title: t.trustMadeInGermanyTitle,
      desc: t.trustMadeInGermanyDesc,
      tag: "DEUTSCHER MASSSTAB"
    },
    {
      icon: ShieldCheck,
      title: t.trustDermatologyTitle,
      desc: t.trustDermatologyDesc,
      tag: "CERTIFIED 2026"
    },
    {
      icon: Leaf,
      title: t.trustPureIngredientsTitle,
      desc: t.trustPureIngredientsDesc,
      tag: "100% REIN"
    },
    {
      icon: Truck,
      title: t.trustSecureCheckoutTitle,
      desc: t.trustSecureCheckoutDesc,
      tag: "DHL EXPRESS"
    }
  ];

  return (
    <div id="trust-bar-section" className="bg-[#FCFBF8] border-y border-[#E1D9CC]/50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8 divide-y md:divide-y-0 lg:divide-x lg:divide-[#E1D9CC]/40 rtl:divide-x-reverse">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                id={`trust-item-${index}`}
                key={index} 
                className="flex items-start space-x-4 rtl:space-x-reverse group hover:translate-y-[-1px] transition-transform duration-300 pt-6 md:pt-0 lg:pl-6 first:pl-0 first:pt-0"
              >
                <div className="bg-brand-warm-white p-3.5 rounded-full border border-[#D1C9BC]/45 text-brand-green group-hover:bg-brand-green group-hover:text-brand-gold group-hover:border-brand-green transition-all duration-500 shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.25]" />
                </div>
                <div className="flex-1">
                  <span className="block font-mono text-[9px] text-[#C5A059] tracking-[0.18em] font-medium mb-1.5 uppercase">
                    {item.tag}
                  </span>
                  <h4 className="font-display font-medium text-sm text-brand-green mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs text-brand-text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
