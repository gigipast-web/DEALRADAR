import React from 'react';
import { 
  Sparkles, 
  Check, 
  ArrowRight, 
  Zap, 
  Award, 
  ShieldCheck, 
  Compass, 
  Tag, 
  Radio, 
  Layers,
  TrendingUp,
  X
} from 'lucide-react';
import { triggerHaptic } from '../utils/barcodeGenerator';

export interface USBrandName {
  name: string;
  badge: string;
  taglineEn: string;
  pitchFr: string;
  category: 'Tech & Detection' | 'Action & Snap' | 'Aisle & Retail' | 'Unicorn 1-Word';
  domainIdea: string;
  accentClass: string;
}

export const US_BRAND_CANDIDATES: USBrandName[] = [
  {
    name: 'DealRadar',
    badge: 'Recommandé #1',
    taglineEn: 'The In-Store Deal Detector',
    pitchFr: 'Clair, percutant et universel. Il conserve l’analogie exacte du "radar" et fonctionne aussi bien aux USA qu’en Europe.',
    category: 'Tech & Detection',
    domainIdea: 'getdealradar.com / dealradar.app',
    accentClass: 'from-blue-600 to-indigo-600',
  },
  {
    name: 'AisleSense',
    badge: 'Tech & AI Vibe',
    taglineEn: 'Step in. Sense every deal in the aisle.',
    pitchFr: 'Très Silicon Valley. "Aisle" (rayon) est le mot shopping américain par excellence. Évoque une détection intelligente et magique.',
    category: 'Aisle & Retail',
    domainIdea: 'aislesense.com / tryaisle.com',
    accentClass: 'from-emerald-600 to-teal-700',
  },
  {
    name: 'CartSnap',
    badge: 'Grand Public & Mobile',
    taglineEn: 'The Shazam for in-store discounts.',
    pitchFr: 'Clin d’œil direct à Shazam et Snapchat. Évoque la rapidité instantanée : un coup d’œil ou un scan, et le panier est remisé.',
    category: 'Action & Snap',
    domainIdea: 'cartsnap.app / cartsnap.io',
    accentClass: 'from-purple-600 to-pink-600',
  },
  {
    name: 'WalkInDeals',
    badge: 'Le plus explicite',
    taglineEn: 'Walk in. Save instantly.',
    pitchFr: 'Traduit mot pour mot votre concept : le client n’a rien à faire, il marche dans le magasin et les réductions apparaissent.',
    category: 'Tech & Detection',
    domainIdea: 'walkindeals.com',
    accentClass: 'from-amber-600 to-orange-600',
  },
  {
    name: 'AislePass',
    badge: 'VIP & Fidélité',
    taglineEn: 'Your VIP pass to every store aisle.',
    pitchFr: 'Donne l’impression d’un pass privilège qui déverrouille tous les prix membres (Tesco Clubcard, Target Circle, Walmart+).',
    category: 'Aisle & Retail',
    domainIdea: 'aislepass.com / getaislepass.com',
    accentClass: 'from-cyan-600 to-blue-700',
  },
  {
    name: 'Clipr',
    badge: 'Anti-Corvée Couponing',
    taglineEn: 'Zero clipping. Pure savings at checkout.',
    pitchFr: 'Joue sur le mot "Coupon Clipping" (la tradition américaine de découper les bons), en montrant que l’app fait tout automatiquement.',
    category: 'Action & Snap',
    domainIdea: 'clipr.app / clipr.co',
    accentClass: 'from-rose-600 to-red-600',
  },
  {
    name: 'Aisle',
    badge: 'Style Licorne Épurée',
    taglineEn: 'Smart savings wherever you shop.',
    pitchFr: 'À l’image de "Honey" ou "Fetch", un nom mono-mot épuré et prestigieux pour lever des fonds et s’imposer comme standard.',
    category: 'Unicorn 1-Word',
    domainIdea: 'aisle.app / withaisle.com',
    accentClass: 'from-slate-900 to-slate-800',
  },
];

interface BrandNamingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentBrandName: string;
  onSelectBrandName: (name: string, tagline: string) => void;
}

export const BrandNamingModal: React.FC<BrandNamingModalProps> = ({
  isOpen,
  onClose,
  currentBrandName,
  onSelectBrandName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Branding & Stratégie USA</span>
              </span>
              <span className="text-xs text-slate-500">
                Lancement sur le marché américain
              </span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">
              Comment appeler cette appli en anglais US ?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Aux États-Unis, les consommateurs raffolent des noms d'action courts et du vocabulaire retail physique (<em>Aisle, Deals, Snap, Clip</em>).
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto space-y-5 pr-1">
          
          {/* US Market Insights Box */}
          <div className="p-4 bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-2xl space-y-2 text-xs">
            <div className="font-bold flex items-center gap-1.5 text-blue-200 uppercase tracking-wider text-[11px]">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              <span>Pourquoi ce positionnement cartonne aux États-Unis :</span>
            </div>
            <p className="text-indigo-100 leading-relaxed">
              L'extension <strong>Honey</strong> (rachetée 4 milliards $ par PayPal) a conquis le web en testant automatiquement les codes promo sur navigateur desktop. 
              <strong> Votre application est littéralement le « Honey du monde physique » (In-Store Honey)</strong> : elle teste et applique les réductions en magasin physique sans aucun effort.
            </p>
          </div>

          {/* Cards Grid of Names */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Sélectionnez un nom pour le tester en direct dans l'interface :
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {US_BRAND_CANDIDATES.map((brand) => {
                const isActive = currentBrandName.toLowerCase() === brand.name.toLowerCase();

                return (
                  <div
                    key={brand.name}
                    className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                      isActive
                        ? 'bg-blue-50/70 border-blue-400 ring-2 ring-blue-500/30 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <h4 className="text-lg font-black text-slate-900 tracking-tight">
                            {brand.name}
                          </h4>
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                          )}
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                          {brand.badge}
                        </span>
                      </div>

                      <div className="text-xs font-bold text-blue-700 italic mb-2">
                        « {brand.taglineEn} »
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed mb-3">
                        {brand.pitchFr}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-slate-600 truncate">
                        {brand.domainIdea}
                      </span>

                      <button
                        onClick={() => {
                          triggerHaptic(40);
                          onSelectBrandName(brand.name, brand.taglineEn);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shrink-0 ${
                          isActive
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        {isActive ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Actif</span>
                          </>
                        ) : (
                          <>
                            <span>Tester ce nom</span>
                            <ArrowRight className="w-3 h-3" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* App Store Slogans & Keywords Table */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
            <div className="bg-slate-100 p-3 font-bold text-slate-800 border-b border-slate-200">
              Formules de sous-titres pour l'App Store américain (ASO)
            </div>
            <div className="p-4 space-y-2.5 text-slate-700">
              <div className="flex items-start gap-2">
                <span className="font-bold text-slate-900 shrink-0">Option 1 :</span>
                <span><strong>DealRadar:</strong> In-Store Deals & Grocery Coupons</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-slate-900 shrink-0">Option 2 :</span>
                <span><strong>AisleSense:</strong> Automatic Store Discounts & Price Tracker</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-slate-900 shrink-0">Option 3 :</span>
                <span><strong>CartSnap:</strong> The Shazam of Store Savings</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-slate-900 shrink-0">Option 4 :</span>
                <span><strong>WalkInDeals:</strong> Save at Walmart, Target & Grocery Stores</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500">
            Nom actuellement affiché dans l'app : <strong className="text-slate-900">{currentBrandName}</strong>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs cursor-pointer transition-colors"
          >
            Fermer
          </button>
        </div>

      </div>
    </div>
  );
};
