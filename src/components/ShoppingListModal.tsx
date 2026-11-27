import React from 'react';
import { CartItem, Store } from '../types';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  CheckCircle2, 
  Coins, 
  Receipt,
  X
} from 'lucide-react';
import { triggerHaptic } from '../utils/barcodeGenerator';

interface ShoppingListModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currentStore: Store;
  onUpdateQuantity: (promoId: string, delta: number) => void;
  onRemoveItem: (promoId: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
}

export const ShoppingListModal: React.FC<ShoppingListModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  currentStore,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
}) => {
  if (!isOpen) return null;

  const totalSavings = cartItems.reduce(
    (acc, item) => acc + item.promotion.savingsAmount * item.quantity, 
    0
  );
  const totalToPay = cartItems.reduce(
    (acc, item) => acc + item.promotion.discountedPrice * item.quantity, 
    0
  );
  const totalRegular = cartItems.reduce(
    (acc, item) => acc + item.promotion.originalPrice * item.quantity, 
    0
  );

  const handleCheckoutAndClose = () => {
    triggerHaptic([30, 80]);
    onCheckout();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
        
        {/* Top Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900">
                Mes courses en rayon
              </h3>
              <div className="text-xs text-slate-500">
                {cartItems.length} article{cartItems.length > 1 ? 's' : ''} sélectionné{cartItems.length > 1 ? 's' : ''}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center text-sm font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="text-sm font-bold text-slate-800">Votre panier est vide</div>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Ajoutez les articles remisés depuis le catalogue pour calculer immédiatement vos économies.
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.promotion.id}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="text-2xl shrink-0">
                    {item.promotion.productIcon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">
                      {item.promotion.title}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {item.promotion.discountBadge} · <strong className="text-emerald-700 font-bold">-{item.promotion.savingsAmount.toFixed(2)}€/u</strong>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5">
                    <button
                      onClick={() => onUpdateQuantity(item.promotion.id, -1)}
                      className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded text-xs cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-xs font-bold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.promotion.id, 1)}
                      className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded text-xs cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.promotion.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                    title="Retirer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Bottom Total & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between text-slate-500">
                <span>Total plein tarif :</span>
                <span className="line-through tabular-nums">{totalRegular.toFixed(2)} €</span>
              </div>
              <div className="flex items-center justify-between text-emerald-700 font-bold">
                <span>Économies réalisées :</span>
                <span className="tabular-nums text-sm">-{totalSavings.toFixed(2)} €</span>
              </div>
              <div className="flex items-center justify-between text-slate-900 font-black text-base pt-1 border-t border-slate-200">
                <span>Total à régler en caisse :</span>
                <span className="tabular-nums text-lg text-blue-900">{totalToPay.toFixed(2)} €</span>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={onClearCart}
                className="py-3 px-3 text-xs font-semibold text-slate-600 hover:text-red-600 bg-white border border-slate-300 rounded-xl cursor-pointer"
              >
                Vider
              </button>
              <button
                onClick={handleCheckoutAndClose}
                className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Coins className="w-4 h-4 text-amber-300" />
                <span>Simuler passage en caisse</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
