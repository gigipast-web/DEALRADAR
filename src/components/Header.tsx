import React from 'react';
import { 
  Radio, 
  Tag, 
  Barcode, 
  ArrowLeftRight, 
  CreditCard, 
  ShoppingBag, 
  MapPin,
  Sparkles,
  Info
} from 'lucide-react';
import { Globe2 } from 'lucide-react';
import { Store, CountryCode } from '../types';
import { INTERNATIONAL_MARKETS } from '../data/storesData';

export type ActiveTab = 'promos' | 'radar' | 'scanner' | 'comparator' | 'wallet' | 'savings' | 'alerts';

interface HeaderProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  currentStore: Store;
  activeCountry: CountryCode;
  brandName?: string;
  tagline?: string;
  cartCount: number;
  totalCartSavings: number;
  onOpenCart: () => void;
  onOpenBusinessModel: () => void;
  onSelectStoreOpen: () => void;
  onOpenInternationalModal: () => void;
  onOpenBrandNaming: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onTabChange,
  currentStore,
  activeCountry,
  brandName = 'DealRadar',
  tagline = 'The In-Store Deal Detector',
  cartCount,
  totalCartSavings,
  onOpenCart,
  onOpenBusinessModel,
  onSelectStoreOpen,
  onOpenInternationalModal,
  onOpenBrandNaming,
}) => {
  const currentMarket = INTERNATIONAL_MARKETS[activeCountry] || INTERNATIONAL_MARKETS['FR'];
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Primary Top Bar adhering to 3-zone contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        
        {/* Zone 1: Single text element wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button 
            onClick={() => onTabChange('promos')}
            className="flex items-center gap-2 group text-left cursor-pointer focus-visible:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
                {brandName}
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                {tagline}
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Navigation links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          <button
            onClick={() => onTabChange('promos')}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'promos'
                ? 'bg-blue-50 text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span>Promotions</span>
          </button>

          <button
            onClick={() => onTabChange('radar')}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'radar'
                ? 'bg-blue-50 text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Radio className="w-4 h-4" />
            <span>Radar Magasins</span>
          </button>

          <button
            onClick={() => onTabChange('scanner')}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'scanner'
                ? 'bg-blue-50 text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Barcode className="w-4 h-4" />
            <span>Scanner Code-Barres</span>
          </button>

          <button
            onClick={() => onTabChange('comparator')}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'comparator'
                ? 'bg-blue-50 text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span>Comparateur</span>
          </button>

          <button
            onClick={() => onTabChange('wallet')}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'wallet'
                ? 'bg-blue-50 text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Cartes Fidélité</span>
          </button>

          <button
            onClick={() => onTabChange('savings')}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'savings'
                ? 'bg-blue-50 text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Économies</span>
          </button>
        </nav>

        {/* Zone 3: Active store badge & Primary Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Active Store pill trigger */}
          <button
            onClick={onSelectStoreOpen}
            className="flex items-center gap-2 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-medium transition-colors border border-slate-200 cursor-pointer max-w-[150px] sm:max-w-[210px] truncate"
            title="Cliquez pour changer de magasin ou simuler une entrée"
          >
            <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span className="truncate font-semibold">{currentStore.name}</span>
            <span className="hidden sm:inline text-slate-600">· changer</span>
          </button>

          {/* US Brand Naming Studio Trigger */}
          <button
            onClick={onOpenBrandNaming}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-lg text-xs font-bold border border-amber-200 transition-colors cursor-pointer"
            title="Idées de noms en anglais US (DealRadar, AisleSense, CartSnap...)"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span className="hidden sm:inline">Nom US</span>
          </button>

          {/* International Country Hub Selector */}
          <button
            onClick={onOpenInternationalModal}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
            title="Validité dans le monde entier & Changer de pays"
          >
            <span className="text-base">{currentMarket.flag}</span>
            <span className="hidden sm:inline font-bold">{currentMarket.currencyCode}</span>
            <Globe2 className="w-3.5 h-3.5 text-blue-600 hidden md:inline" />
          </button>

          {/* Business Model explainer */}
          <button
            onClick={onOpenBusinessModel}
            className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
            title="Modèle économique & Vision du projet"
          >
            <Info className="w-5 h-5" />
          </button>

          {/* Shopping list / Cart button */}
          <button
            onClick={onOpenCart}
            className="relative px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-xs sm:text-sm flex items-center gap-2 shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden md:inline">Mes courses</span>
            {cartCount > 0 ? (
              <span className="bg-white text-blue-700 text-xs font-bold px-1.5 py-0.2 rounded-full tabular-nums">
                {cartCount}
              </span>
            ) : (
              <span className="hidden sm:inline text-blue-100 text-xs">0</span>
            )}
            {totalCartSavings > 0 && (
              <span className="hidden xl:inline text-emerald-200 font-bold tabular-nums">
                (-{totalCartSavings.toFixed(2)}€)
              </span>
            )}
          </button>
        </div>

      </div>

      {/* Subnav for mobile / tablet screens */}
      <div className="lg:hidden border-t border-slate-100 bg-slate-50/80 overflow-x-auto no-scrollbar py-1.5 px-3 flex items-center gap-1">
        <button
          onClick={() => onTabChange('promos')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'promos' ? 'bg-white text-blue-700 shadow-xs border border-slate-200' : 'text-slate-600'
          }`}
        >
          Promotions
        </button>
        <button
          onClick={() => onTabChange('radar')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'radar' ? 'bg-white text-blue-700 shadow-xs border border-slate-200' : 'text-slate-600'
          }`}
        >
          Radar GPS
        </button>
        <button
          onClick={() => onTabChange('scanner')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'scanner' ? 'bg-white text-blue-700 shadow-xs border border-slate-200' : 'text-slate-600'
          }`}
        >
          Scanner
        </button>
        <button
          onClick={() => onTabChange('comparator')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'comparator' ? 'bg-white text-blue-700 shadow-xs border border-slate-200' : 'text-slate-600'
          }`}
        >
          Comparateur
        </button>
        <button
          onClick={() => onTabChange('wallet')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'wallet' ? 'bg-white text-blue-700 shadow-xs border border-slate-200' : 'text-slate-600'
          }`}
        >
          Cartes Fidélité
        </button>
        <button
          onClick={() => onTabChange('savings')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'savings' ? 'bg-white text-blue-700 shadow-xs border border-slate-200' : 'text-slate-600'
          }`}
        >
          Économies
        </button>
      </div>
    </header>
  );
};
