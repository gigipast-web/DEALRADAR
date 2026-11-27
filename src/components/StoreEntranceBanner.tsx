import React, { useEffect, useState } from 'react';
import { 
  Store, 
  Promotion 
} from '../types';
import { 
  MapPin, 
  Sparkles, 
  X, 
  ArrowRight, 
  CheckCircle2, 
  BellRing,
  Volume2,
  TrendingDown
} from 'lucide-react';
import { triggerHaptic } from '../utils/barcodeGenerator';

interface StoreEntranceBannerProps {
  store: Store;
  onViewPromos: () => void;
  onDismiss: () => void;
  onAddAllTopDeals: (promos: Promotion[]) => void;
}

export const StoreEntranceBanner: React.FC<StoreEntranceBannerProps> = ({
  store,
  onViewPromos,
  onDismiss,
  onAddAllTopDeals,
}) => {
  const [soundPlayed, setSoundPlayed] = useState(false);
  const [allAdded, setAllAdded] = useState(false);

  // Take top 5 deals for the arrival notification as requested
  const topDeals = store.promotions.slice(0, 5);

  useEffect(() => {
    // Trigger haptic vibration on store detection
    triggerHaptic([50, 100, 50]);
  }, [store.id]);

  const playChime = () => {
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.12); // A5
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
      setSoundPlayed(true);
      setTimeout(() => setSoundPlayed(false), 2000);
    } catch {
      // AudioContext not allowed without interaction
    }
  };

  const handleAddAll = () => {
    onAddAllTopDeals(topDeals);
    setAllAdded(true);
    triggerHaptic(40);
    setTimeout(() => setAllAdded(false), 3000);
  };

  return (
    <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl border-b border-indigo-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Main welcome message */}
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20 text-2xl shadow-inner">
              🛒
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  Magasin détecté automatiquement par GPS
                </span>
                <span className="text-xs text-indigo-200">
                  {store.city} · {store.address}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
                Bienvenue chez {store.name} !
              </h2>
              <p className="text-sm text-indigo-100/90 mt-0.5">
                <span className="font-bold text-amber-300">{store.activePromosCount} promotions</span> et réductions actives aujourd'hui. Profitez-en avant votre passage en caisse !
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 sm:gap-3 self-end lg:self-center shrink-0">
            <button
              onClick={playChime}
              className="p-2 text-indigo-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              title="Tester le carillon de notification"
            >
              <Volume2 className={`w-4 h-4 ${soundPlayed ? 'text-amber-400' : ''}`} />
            </button>
            <button
              onClick={handleAddAll}
              disabled={allAdded}
              className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5"
            >
              {allAdded ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>5 offres ajoutées !</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Ajouter les 5 au panier</span>
                </>
              )}
            </button>
            <button
              onClick={onViewPromos}
              className="px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Voir le catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onDismiss}
              className="p-1.5 text-indigo-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              title="Masquer la notification"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Quick highlight table of top promotions as requested in the brief */}
        <div className="mt-4 pt-3 border-t border-white/10">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-200 mb-2 flex items-center gap-2">
            <TrendingDown className="w-3.5 h-3.5 text-amber-300" />
            <span>Top réductions disponibles immédiatement dans les rayons :</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {topDeals.map((promo) => (
              <div 
                key={promo.id} 
                className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-2.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-lg">{promo.productIcon}</span>
                    <span className="px-1.5 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[11px] font-black tracking-tight">
                      {promo.discountBadge}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-white line-clamp-1">
                    {promo.brand}
                  </div>
                  <div className="text-[11px] text-indigo-200 line-clamp-1" title={promo.title}>
                    {promo.title}
                  </div>
                </div>
                <div className="mt-2 flex items-baseline justify-between pt-1 border-t border-white/10 text-xs">
                  <span className="line-through text-slate-400 text-[11px]">
                    {store.id.includes('-us') ? `$${promo.originalPrice.toFixed(2)}` : store.id.includes('-uk') ? `£${promo.originalPrice.toFixed(2)}` : `${promo.originalPrice.toFixed(2)} €`}
                  </span>
                  <span className="font-black text-amber-300">
                    {store.id.includes('-us') ? `$${promo.discountedPrice.toFixed(2)}` : store.id.includes('-uk') ? `£${promo.discountedPrice.toFixed(2)}` : `${promo.discountedPrice.toFixed(2)} €`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
