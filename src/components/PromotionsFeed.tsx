import React, { useState } from 'react';
import { 
  Store, 
  Promotion, 
  PromoType, 
  CartItem 
} from '../types';
import { 
  Search, 
  Filter, 
  Tag, 
  Sparkles, 
  Plus, 
  Check, 
  Clock, 
  CreditCard, 
  ArrowLeftRight, 
  Percent, 
  Gift, 
  Ticket, 
  ShieldCheck, 
  HelpCircle,
  Barcode as BarcodeIcon,
  Layers
} from 'lucide-react';
import { SvgBarcode, triggerHaptic } from '../utils/barcodeGenerator';

interface PromotionsFeedProps {
  currentStore: Store;
  onAddToCart: (promotion: Promotion) => void;
  cartItems: CartItem[];
  onOpenScannerForProduct: (barcode: string) => void;
  onOpenWallet: () => void;
}

export const PromotionsFeed: React.FC<PromotionsFeedProps> = ({
  currentStore,
  onAddToCart,
  cartItems,
  onOpenScannerForProduct,
  onOpenWallet,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [activatedCoupons, setActivatedCoupons] = useState<Record<string, boolean>>({});
  const [activeBarcodeModal, setActiveBarcodeModal] = useState<Promotion | null>(null);
  const [showComparisonFor, setShowComparisonFor] = useState<string | null>(null);

  const promoTypes: { key: string; label: string; icon: React.ReactNode }[] = [
    { key: 'all', label: 'Toutes les promos', icon: <Tag className="w-3.5 h-3.5" /> },
    { key: 'discount_percent', label: 'Remises immédiates', icon: <Percent className="w-3.5 h-3.5" /> },
    { key: 'buy_get_free', label: '2 achetés = 1 offert', icon: <Gift className="w-3.5 h-3.5" /> },
    { key: 'loyalty_cashback', label: 'Cagnotte Fidélité', icon: <CreditCard className="w-3.5 h-3.5" /> },
    { key: 'coupon', label: 'Bons à activer', icon: <Ticket className="w-3.5 h-3.5" /> },
    { key: 'member_only', label: 'Exclusivités Membres', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
  ];

  // Extract unique departments for filter
  const departments = ['all', ...Array.from(new Set(currentStore.promotions.map((p) => p.department)))];

  const filteredPromotions = currentStore.promotions.filter((promo) => {
    const matchesSearch = 
      promo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      promo.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      promo.department.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = selectedType === 'all' || promo.promoType === selectedType;
    const matchesDept = selectedDept === 'all' || promo.department === selectedDept;

    return matchesSearch && matchesType && matchesDept;
  });

  const handleToggleCoupon = (promoId: string) => {
    triggerHaptic(50);
    setActivatedCoupons((prev) => ({
      ...prev,
      [promoId]: !prev[promoId],
    }));
  };

  const isItemInCart = (promoId: string) => {
    return cartItems.some((item) => item.promotion.id === promoId);
  };

  return (
    <div className="space-y-6">
      
      {/* Store Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                {currentStore.category}
              </span>
              <span className="text-xs text-slate-500">
                {currentStore.city} · {currentStore.address}
              </span>
              <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                ● {currentStore.openStatus} ({currentStore.hours})
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Promotions en cours chez {currentStore.name}
            </h1>

            <p className="text-sm text-slate-600">
              Détecté à l’entrée. Vous bénéficiez de <strong className="text-blue-700">{currentStore.promotions.length} réductions exclusives</strong> applicables immédiatement en caisse.
            </p>
          </div>

          {/* Connected Loyalty Card Quick Action */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-center justify-between gap-4 shrink-0">
            <div>
              <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                Votre carte liée :
              </div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">
                {currentStore.loyaltyCardName}
              </div>
              <div className="text-xs text-blue-600 font-medium mt-0.5">
                Prête à biper en caisse
              </div>
            </div>
            <button
              onClick={onOpenWallet}
              className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              Afficher carte
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mt-6 pt-5 border-t border-slate-100 space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Rechercher un produit (café, lessive, nutella, vélo, dior...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  Effacer
                </button>
              )}
            </div>

            {/* Department selector */}
            <div className="sm:w-64">
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
              >
                <option value="all">Tous les rayons</option>
                {departments.filter(d => d !== 'all').map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Promo Type pills (interactive tabs) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar pt-1">
            {promoTypes.map((t) => (
              <button
                key={t.key}
                onClick={() => setSelectedType(t.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                  selectedType === t.key
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Promotions Grid */}
      {filteredPromotions.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">Aucune promotion trouvée</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Essayez d'ajuster vos critères de recherche ou sélectionnez un autre rayon.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedType('all');
              setSelectedDept('all');
            }}
            className="mt-4 px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPromotions.map((promo) => {
            const inCart = isItemInCart(promo.id);
            const isCouponActive = promo.isCoupon ? !!activatedCoupons[promo.id] : true;
            const hasNearbyComparison = promo.comparisons && promo.comparisons.length > 0;
            const showingComparison = showComparisonFor === promo.id;

            return (
              <div
                key={promo.id}
                className="bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
              >
                {/* Top Section */}
                <div className="p-5">
                  
                  {/* Category and Badges */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                      <span>{promo.department}</span>
                      {promo.isSponsored && (
                        <>
                          <span>·</span>
                          <span className="text-amber-700 font-bold bg-amber-50 px-1.5 py-0.2 rounded text-[10px] border border-amber-200">
                            {promo.sponsorTag || 'Sponsorisé'}
                          </span>
                        </>
                      )}
                    </div>

                    <span className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-xs font-black tracking-tight shadow-xs">
                      {promo.discountBadge}
                    </span>
                  </div>

                  {/* Product visual & details */}
                  <div className="flex items-start gap-3.5 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-slate-100 to-slate-50 border border-slate-200/80 flex items-center justify-center text-3xl shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                      {promo.productIcon}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                        {promo.brand}
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug line-clamp-2 mt-0.5">
                        {promo.title}
                      </h3>
                      <div className="text-[11px] text-slate-500 mt-1">
                        Valable jusqu'au <span className="font-semibold text-slate-700">{promo.validUntil}</span>
                      </div>
                    </div>
                  </div>

                  {/* Price & Savings Block */}
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 mb-3 flex items-baseline justify-between">
                    <div>
                      <div className="text-[11px] text-slate-500 line-through">
                        Prix initial : {currentStore.id.includes('-us') ? `$${promo.originalPrice.toFixed(2)}` : currentStore.id.includes('-uk') ? `£${promo.originalPrice.toFixed(2)}` : `${promo.originalPrice.toFixed(2)} €`}
                      </div>
                      <div className="text-xl font-black text-slate-900 tabular-nums">
                        {currentStore.id.includes('-us') ? `$${promo.discountedPrice.toFixed(2)}` : currentStore.id.includes('-uk') ? `£${promo.discountedPrice.toFixed(2)}` : `${promo.discountedPrice.toFixed(2)} €`}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-emerald-600 font-bold">
                        Économie immédiate
                      </div>
                      <div className="text-base font-black text-emerald-700 tabular-nums">
                        -{currentStore.id.includes('-us') ? `$${promo.savingsAmount.toFixed(2)}` : currentStore.id.includes('-uk') ? `£${promo.savingsAmount.toFixed(2)}` : `${promo.savingsAmount.toFixed(2)} €`}
                      </div>
                    </div>
                  </div>

                  {/* Conditions & details */}
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                    {promo.conditions}
                  </p>

                  {/* Coupon activation alert if coupon */}
                  {promo.isCoupon && (
                    <div className="mb-3">
                      <button
                        onClick={() => handleToggleCoupon(promo.id)}
                        className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                          isCouponActive
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                            : 'bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <Ticket className="w-4 h-4" />
                          <span>{isCouponActive ? '✓ Coupon activé sur votre compte' : 'Activer ce bon de -2,00€'}</span>
                        </div>
                        <span className="text-[11px] underline">
                          {isCouponActive ? 'Voir code' : 'Activer'}
                        </span>
                      </button>
                    </div>
                  )}

                  {/* Competitor Price Comparison Toggle */}
                  {hasNearbyComparison && (
                    <div className="mb-3">
                      <button
                        onClick={() => setShowComparisonFor(showingComparison ? null : promo.id)}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                      >
                        <ArrowLeftRight className="w-3.5 h-3.5" />
                        <span>
                          {showingComparison ? 'Masquer la comparaison' : 'Comparer avec les magasins voisins (ex: E.Leclerc)'}
                        </span>
                      </button>

                      {showingComparison && promo.comparisons && (
                        <div className="mt-2 bg-blue-50/80 rounded-xl p-2.5 border border-blue-200 text-xs space-y-1.5">
                          <div className="font-bold text-blue-900 text-[11px] uppercase tracking-wider">
                            Comparateur de prix dans le secteur :
                          </div>
                          {promo.comparisons.map((c) => (
                            <div key={c.storeId} className="flex items-center justify-between text-slate-700">
                              <span className="truncate">{c.storeName}</span>
                              <div className="flex items-center gap-2">
                                <span className="font-bold">{c.price.toFixed(2)} €</span>
                                {c.isCheaper ? (
                                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                                    Moins cher ({c.differenceEuros.toFixed(2)}€)
                                  </span>
                                ) : (
                                  <span className="text-[10px] text-slate-500">
                                    (+{c.differenceEuros.toFixed(2)}€)
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                </div>

                {/* Bottom Actions */}
                <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setActiveBarcodeModal(promo)}
                    className="p-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
                    title="Afficher le code-barres en caisse"
                  >
                    <BarcodeIcon className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onOpenScannerForProduct(promo.barcode)}
                    className="p-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
                    title="Simuler le scan du produit en rayon"
                  >
                    <Sparkles className="w-4 h-4 text-blue-600" />
                  </button>

                  <button
                    onClick={() => onAddToCart(promo)}
                    className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      inCart
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-slate-900 hover:bg-slate-800 text-white shadow-xs'
                    }`}
                  >
                    {inCart ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Dans ma liste ({cartItems.find(i => i.promotion.id === promo.id)?.quantity})</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Ajouter aux courses</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Barcode Modal for cashier scanning */}
      {activeBarcodeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Code-Barres Caisse
              </span>
              <button
                onClick={() => setActiveBarcodeModal(null)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div>
              <h4 className="text-base font-bold text-slate-900">
                {activeBarcodeModal.title}
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Présentez ce code-barres au lecteur de la borne ou de l'hôte de caisse pour déclencher la remise de <strong className="text-emerald-600">{activeBarcodeModal.discountBadge}</strong>.
              </p>
            </div>

            {/* High contrast barcode */}
            <div className="p-4 bg-white border-2 border-slate-900 rounded-2xl shadow-inner">
              <SvgBarcode value={activeBarcodeModal.barcode} width={260} height={80} />
            </div>

            <div className="text-xs font-mono font-bold text-slate-700">
              EAN: {activeBarcodeModal.barcode}
            </div>

            <button
              onClick={() => setActiveBarcodeModal(null)}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
