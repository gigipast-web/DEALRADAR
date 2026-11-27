import React, { useState } from 'react';
import { TrackedAlert } from '../types';
import { 
  Bell, 
  BellRing, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Sparkles, 
  Percent, 
  Volume2,
  Sliders
} from 'lucide-react';
import { triggerHaptic } from '../utils/barcodeGenerator';

interface CustomAlertsProps {
  alerts: TrackedAlert[];
  onAddAlert: (alert: TrackedAlert) => void;
  onDeleteAlert: (id: string) => void;
  onToggleAlert: (id: string) => void;
}

export const CustomAlerts: React.FC<CustomAlertsProps> = ({
  alerts,
  onAddAlert,
  onDeleteAlert,
  onToggleAlert,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newMinDiscount, setNewMinDiscount] = useState<number>(30);
  const [newCategory, setNewCategory] = useState('Supermarché');
  const [simulatedPush, setSimulatedPush] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim()) return;

    const newAlert: TrackedAlert = {
      id: `alert-${Date.now()}`,
      productName: newProductName,
      category: newCategory,
      minDiscountPercent: newMinDiscount,
      currentDeal: {
        storeName: 'Carrefour Hyper',
        storeId: 'carrefour',
        discountPercent: newMinDiscount + 5,
        price: 4.50,
        savings: 2.10,
      },
      isActive: true,
      createdAt: "Aujourd'hui",
    };

    onAddAlert(newAlert);
    setNewProductName('');
    setShowAddForm(false);
    triggerHaptic([30, 50]);
  };

  const handleSimulatePush = (alertItem: TrackedAlert) => {
    triggerHaptic([60, 100, 60]);
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.1); // A5
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch {
      // Audio fallback
    }

    setSimulatedPush(
      `🔔 Ton produit préféré "${alertItem.productName}" est à -${alertItem.minDiscountPercent}% aujourd'hui chez ${alertItem.currentDeal?.storeName || 'E.Leclerc'} !`
    );

    setTimeout(() => {
      setSimulatedPush(null);
    }, 6000);
  };

  return (
    <div className="space-y-6">
      
      {/* Simulated Smartphone Push Notification Overlay */}
      {simulatedPush && (
        <div className="p-4 rounded-2xl bg-slate-900/95 backdrop-blur-md text-white border border-blue-500/50 shadow-2xl flex items-center justify-between gap-3 animate-in slide-in-from-top-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <BellRing className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-blue-300 uppercase tracking-wider">
                Notification DealRadar en arrière-plan
              </div>
              <div className="text-sm font-bold text-white mt-0.5">
                {simulatedPush}
              </div>
            </div>
          </div>
          <button
            onClick={() => setSimulatedPush(null)}
            className="text-slate-400 hover:text-white text-xs font-bold p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                Veille Automatique
              </span>
              <span className="text-xs text-slate-500">
                Ne ratez plus jamais vos réductions préférées
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Alertes Réductions Personnalisées
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Indiquez les marques et produits que vous achetez régulièrement. Dès qu'un magasin à proximité
              déclenche une promotion supérieure à votre seuil, vous recevez une alerte discrète.
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(true)}
            className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer shadow-xs shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter une alerte</span>
          </button>
        </div>
      </div>

      {/* Add Alert Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-900">
                Créer une nouvelle alerte promo
              </h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-slate-400 hover:text-slate-700 text-base font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nom du produit ou marque
                </label>
                <input
                  type="text"
                  placeholder="Ex: Café L'Or, Couches Pampers, Coca-Cola..."
                  value={newProductName}
                  onChange={(e) => setNewProductName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Rayon / Catégorie
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-700"
                >
                  <option value="Supermarché">Supermarché & Alimentation</option>
                  <option value="Sport">Sport & Vêtements de sport</option>
                  <option value="Beauté & Santé">Beauté & Parfumerie</option>
                  <option value="High-Tech">High-Tech & Culture</option>
                  <option value="Bricolage">Bricolage & Maison</option>
                  <option value="Mode">Mode & Chaussures</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between font-bold text-slate-700 mb-1">
                  <span>Me prévenir si la réduction atteint au moins :</span>
                  <span className="text-blue-700 font-black text-sm">-{newMinDiscount}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="60"
                  step="5"
                  value={newMinDiscount}
                  onChange={(e) => setNewMinDiscount(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>-10%</span>
                  <span>-30%</span>
                  <span>-50% ou plus</span>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl cursor-pointer"
                >
                  Activer l'alerte
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Alerts List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {alerts.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {item.productName}
                    </h3>
                    <div className="text-xs text-slate-500">
                      {item.category} · Seuil minimum : -{item.minDiscountPercent}%
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onToggleAlert(item.id)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    item.isActive
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {item.isActive ? 'Active' : 'En pause'}
                </button>
              </div>

              {/* Current deal match if found */}
              {item.currentDeal && (
                <div className="mt-3 p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold text-amber-900">
                    <span>Offre détectée en ce moment !</span>
                    <span className="text-sm font-black text-red-600">
                      -{item.currentDeal.discountPercent}%
                    </span>
                  </div>
                  <div className="text-slate-700">
                    Disponible chez <strong>{item.currentDeal.storeName}</strong> à {item.currentDeal.price.toFixed(2)} € (économie : {item.currentDeal.savings.toFixed(2)} €).
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <button
                onClick={() => handleSimulatePush(item)}
                className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Tester la notification push</span>
              </button>

              <button
                onClick={() => onDeleteAlert(item.id)}
                className="text-slate-400 hover:text-red-600 p-1 cursor-pointer transition-colors"
                title="Supprimer cette alerte"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
