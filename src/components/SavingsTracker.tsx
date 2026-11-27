import React, { useState } from 'react';
import { SavingsRecord, CartItem, Store } from '../types';
import { 
  Sparkles, 
  TrendingUp, 
  Calendar, 
  ShoppingBag, 
  ArrowUpRight, 
  Award, 
  CheckCircle2, 
  Receipt,
  Download,
  Coins
} from 'lucide-react';
import { triggerHaptic } from '../utils/barcodeGenerator';

interface SavingsTrackerProps {
  history: SavingsRecord[];
  cartItems: CartItem[];
  currentStore: Store;
  onCheckoutCart: () => void;
}

export const SavingsTracker: React.FC<SavingsTrackerProps> = ({
  history,
  cartItems,
  currentStore,
  onCheckoutCart,
}) => {
  const [celebrationMessage, setCelebrationMessage] = useState<string | null>(null);

  const totalLifetimeSaved = history.reduce((sum, h) => sum + h.totalSaved, 0);
  const totalLifetimeSpent = history.reduce((sum, h) => sum + h.totalSpent, 0);
  const totalThisMonth = history.slice(0, 3).reduce((sum, h) => sum + h.totalSaved, 0);
  const totalPromosRedeemed = history.reduce((sum, h) => sum + h.itemsCount, 0);

  // Group by store for visual breakdown
  const storeSavingsMap: Record<string, number> = {};
  history.forEach(h => {
    storeSavingsMap[h.storeName] = (storeSavingsMap[h.storeName] || 0) + h.totalSaved;
  });

  const cartTotalSavings = cartItems.reduce(
    (sum, item) => sum + item.promotion.savingsAmount * item.quantity, 
    0
  );
  const cartTotalSpent = cartItems.reduce(
    (sum, item) => sum + item.promotion.discountedPrice * item.quantity, 
    0
  );

  const handleValidateCheckout = () => {
    if (cartItems.length === 0) return;
    triggerHaptic([40, 80, 40, 80]);
    onCheckoutCart();
    setCelebrationMessage(`🎉 Félicitations ! Vous venez d'économiser ${cartTotalSavings.toFixed(2)} € chez ${currentStore.name} !`);
    setTimeout(() => setCelebrationMessage(null), 5000);
  };

  return (
    <div className="space-y-6">
      
      {/* Celebration Toast */}
      {celebrationMessage && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-bold text-sm shadow-xl flex items-center justify-between animate-in slide-in-from-top-4">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-200" />
            <span>{celebrationMessage}</span>
          </div>
          <button
            onClick={() => setCelebrationMessage(null)}
            className="text-white/80 hover:text-white font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main KPI Banner */}
      <div className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-indigo-900/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400 text-slate-950">
                Chasseur de Réductions Élite
              </span>
              <span className="text-xs text-indigo-200">
                Cumul vérifié depuis votre inscription
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
              {totalLifetimeSaved.toFixed(2)} €
            </h2>
            <p className="text-sm text-indigo-200/90 mt-1 max-w-xl">
              C'est le total réel économisé dans vos magasins grâce à la détection automatique de DealRadar.
            </p>
          </div>

          {/* Monthly Pill */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:text-right shrink-0">
            <div className="text-xs text-indigo-200 font-medium">Ce mois-ci</div>
            <div className="text-2xl font-black text-amber-300 tabular-nums">
              +{totalThisMonth.toFixed(2)} €
            </div>
            <div className="text-[11px] text-emerald-400 font-semibold mt-0.5">
              Économie moyenne de 32% par ticket
            </div>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-indigo-200">Promotions activées</div>
            <div className="text-xl font-black text-white mt-0.5 tabular-nums">
              {totalPromosRedeemed} offres
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Sur 6 enseignes différentes
            </div>
          </div>

          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-indigo-200">Dépenses totales optimisées</div>
            <div className="text-xl font-black text-white mt-0.5 tabular-nums">
              {totalLifetimeSpent.toFixed(2)} €
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Au lieu de {(totalLifetimeSpent + totalLifetimeSaved).toFixed(2)} € plein tarif
            </div>
          </div>

          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-indigo-200">Gain de pouvoir d'achat</div>
            <div className="text-xl font-black text-emerald-400 mt-0.5 tabular-nums">
              +{( (totalLifetimeSaved / (totalLifetimeSpent + totalLifetimeSaved)) * 100 ).toFixed(1)}%
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Par rapport aux prix sans l'application
            </div>
          </div>
        </div>
      </div>

      {/* Cart checkout simulation (enregistrer mes économies du jour) */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-blue-600" />
              <h3 className="text-base font-bold text-slate-900">
                Valider mes achats en caisse aujourd'hui
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Vous venez de passer en caisse chez {currentStore.name} ? Enregistrez votre ticket pour actualiser votre compteur.
            </p>
          </div>

          {cartItems.length > 0 && (
            <button
              onClick={handleValidateCheckout}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer shrink-0"
            >
              <Coins className="w-4 h-4" />
              <span>Valider ({cartTotalSavings.toFixed(2)} € économisés)</span>
            </button>
          )}
        </div>

        {cartItems.length > 0 ? (
          <div className="mt-4 bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
            <div className="text-xs font-bold text-slate-700 mb-2">
              Articles prêts pour la caisse chez {currentStore.name} :
            </div>
            <div className="space-y-1.5 text-xs text-slate-600">
              {cartItems.map((item) => (
                <div key={item.promotion.id} className="flex items-center justify-between">
                  <span className="truncate">
                    {item.quantity}x {item.promotion.title}
                  </span>
                  <span className="font-bold text-emerald-700 shrink-0">
                    -{(item.promotion.savingsAmount * item.quantity).toFixed(2)} €
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-4 p-4 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl border border-slate-100">
            Ajoutez des articles en promotion dans le catalogue pour simuler un passage en caisse.
          </div>
        )}
      </div>

      {/* Grid: Store breakdown & History table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Retailer Breakdown */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Économies par enseigne</span>
          </h3>

          <div className="space-y-3">
            {Object.entries(storeSavingsMap).map(([storeName, saved]) => {
              const percent = Math.min(100, Math.round((saved / totalLifetimeSaved) * 100));

              return (
                <div key={storeName} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">{storeName}</span>
                    <span className="font-bold text-slate-900 tabular-nums">{saved.toFixed(2)} € ({percent}%)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-blue-600 transition-all duration-500"
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* History table */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>Historique des passages en caisse</span>
            </h3>
            <span className="text-xs text-slate-500">{history.length} tickets validés</span>
          </div>

          <div className="divide-y divide-slate-100">
            {history.map((record) => (
              <div key={record.id} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">{record.storeName}</div>
                  <div className="text-[11px] text-slate-500">{record.date} · {record.itemsCount} articles remisés</div>
                </div>
                <div className="text-right">
                  <div className="font-black text-emerald-700 text-sm tabular-nums">
                    +{record.totalSaved.toFixed(2)} €
                  </div>
                  <div className="text-[11px] text-slate-500 tabular-nums">
                    payé {record.totalSpent.toFixed(2)} €
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
