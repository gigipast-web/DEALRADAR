import React from 'react';
import { Store } from '../types';
import { MapPin, Check, Footprints, Clock, Tag } from 'lucide-react';
import { triggerHaptic } from '../utils/barcodeGenerator';

interface StoreSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  stores: Store[];
  currentStore: Store;
  onSelectStore: (store: Store) => void;
}

export const StoreSwitcherModal: React.FC<StoreSwitcherModalProps> = ({
  isOpen,
  onClose,
  stores,
  currentStore,
  onSelectStore,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
        
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 shrink-0">
          <div>
            <h3 className="text-lg font-black text-slate-900">
              Changer de magasin
            </h3>
            <p className="text-xs text-slate-500">
              Simulez votre entrée dans un autre magasin pour tester la détection automatique.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center text-sm font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {stores.map((s) => {
            const isCurrent = s.id === currentStore.id;

            return (
              <button
                key={s.id}
                onClick={() => {
                  triggerHaptic([30, 60]);
                  onSelectStore(s);
                  onClose();
                }}
                className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  isCurrent
                    ? 'bg-blue-50 border-blue-400 text-blue-950 shadow-xs'
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-700 shrink-0">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-bold flex items-center gap-2">
                      <span>{s.name}</span>
                      <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.2 rounded-full">
                        {s.category}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {s.city} · {s.activePromosCount} promotions
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  {isCurrent ? (
                    <span className="px-2.5 py-1 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>Actuel</span>
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-500">
                      À {s.distanceMeters} m
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="pt-2 border-t border-slate-100 shrink-0">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer"
          >
            Fermer
          </button>
        </div>

      </div>
    </div>
  );
};
