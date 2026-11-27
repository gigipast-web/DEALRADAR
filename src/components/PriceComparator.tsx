import React, { useState } from 'react';
import { Store, Promotion } from '../types';
import { 
  ArrowLeftRight, 
  Search, 
  MapPin, 
  CheckCircle2, 
  TrendingDown, 
  AlertCircle,
  Footprints,
  Car,
  Sparkles
} from 'lucide-react';
import { triggerHaptic } from '../utils/barcodeGenerator';

interface PriceComparatorProps {
  stores: Store[];
  currentStore: Store;
  onSwitchStore: (store: Store) => void;
  onAddToCart: (promo: Promotion) => void;
}

export const PriceComparator: React.FC<PriceComparatorProps> = ({
  stores,
  currentStore,
  onSwitchStore,
  onAddToCart,
}) => {
  const [selectedProductBarcode, setSelectedProductBarcode] = useState<string>('8711000357821'); // Café L'Or

  // Reference catalog of items to compare across stores
  const comparisonItems = [
    {
      barcode: '8711000357821',
      title: "Café soluble L'Or Espresso Intense 200g",
      brand: "L'Or",
      icon: '☕',
      department: 'Épicerie',
      retailers: [
        { storeId: 'leclerc', storeName: 'E.Leclerc Meudon', distance: '800 m', price: 4.45, originalPrice: 6.85, discount: '-35%', isBest: true },
        { storeId: 'carrefour', storeName: 'Carrefour Hyper Vélizy', distance: '0 m (ici)', price: 4.79, originalPrice: 6.85, discount: '-30%', isBest: false },
        { storeId: 'auchan', storeName: 'Auchan Grand Val', distance: '1.4 km', price: 4.95, originalPrice: 6.85, discount: '-28%', isBest: false },
        { storeId: 'intermarche', storeName: 'Intermarché Super', distance: '2.1 km', price: 5.10, originalPrice: 6.85, discount: '-25%', isBest: false },
      ]
    },
    {
      barcode: '8001090123456',
      title: 'Lessive Ariel Pods + Extra Détachant (x40)',
      brand: 'Ariel',
      icon: '🧺',
      department: 'Entretien',
      retailers: [
        { storeId: 'carrefour', storeName: 'Carrefour Hyper Vélizy', distance: '0 m (ici)', price: 11.34, originalPrice: 18.90, discount: '-40%', isBest: true },
        { storeId: 'auchan', storeName: 'Auchan Grand Val', distance: '1.4 km', price: 11.90, originalPrice: 18.90, discount: '-37%', isBest: false },
        { storeId: 'leclerc', storeName: 'E.Leclerc Meudon', distance: '800 m', price: 12.20, originalPrice: 18.90, discount: '-35%', isBest: false },
        { storeId: 'intermarche', storeName: 'Intermarché Super', distance: '2.1 km', price: 13.50, originalPrice: 18.90, discount: '-28%', isBest: false },
      ]
    },
    {
      barcode: '3017620422003',
      title: 'Pâte à tartiner Nutella Ferrero 1kg',
      brand: 'Nutella',
      icon: '🍫',
      department: 'Petit Déjeuner',
      retailers: [
        { storeId: 'leclerc', storeName: 'E.Leclerc Meudon', distance: '800 m', price: 4.85, originalPrice: 6.20, discount: '-22%', isBest: true },
        { storeId: 'carrefour', storeName: 'Carrefour Hyper Vélizy', distance: '0 m (ici)', price: 4.96, originalPrice: 6.20, discount: '-20%', isBest: false },
        { storeId: 'lidl', storeName: 'Lidl Discount', distance: '1.9 km', price: 5.15, originalPrice: 6.20, discount: '-17%', isBest: false },
        { storeId: 'auchan', storeName: 'Auchan Grand Val', distance: '1.4 km', price: 5.30, originalPrice: 6.20, discount: '-15%', isBest: false },
      ]
    },
    {
      barcode: '5449000000996',
      title: 'Coca-Cola Original Pack 6 x 1.5L',
      brand: 'Coca-Cola',
      icon: '🥤',
      department: 'Boissons',
      retailers: [
        { storeId: 'auchan', storeName: 'Auchan Grand Val', distance: '1.4 km', price: 8.49, originalPrice: 11.40, discount: '-26%', isBest: true },
        { storeId: 'carrefour', storeName: 'Carrefour Hyper Vélizy', distance: '0 m (ici)', price: 8.55, originalPrice: 11.40, discount: '-25%', isBest: false },
        { storeId: 'leclerc', storeName: 'E.Leclerc Meudon', distance: '800 m', price: 8.90, originalPrice: 11.40, discount: '-22%', isBest: false },
        { storeId: 'intermarche', storeName: 'Intermarché Super', distance: '2.1 km', price: 9.15, originalPrice: 11.40, discount: '-20%', isBest: false },
      ]
    },
    {
      barcode: '3583787123981',
      title: 'Chaussures Running Homme Kiprun KD500 2',
      brand: 'Kiprun Decathlon',
      icon: '👟',
      department: 'Sport & Running',
      retailers: [
        { storeId: 'decathlon', storeName: 'Decathlon Grand Stade', distance: '250 m', price: 72.00, originalPrice: 90.00, discount: '-20%', isBest: true },
        { storeId: 'intersport', storeName: 'Intersport Velizy', distance: '1.8 km', price: 89.99, originalPrice: 90.00, discount: 'Prix standard', isBest: false },
      ]
    },
  ];

  const activeItem = comparisonItems.find(i => i.barcode === selectedProductBarcode) || comparisonItems[0];
  const bestRetailer = activeItem.retailers.find(r => r.isBest) || activeItem.retailers[0];
  const currentRetailerInTable = activeItem.retailers.find(r => r.storeId === currentStore.id);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                Radar Concurrentiel
              </span>
              <span className="text-xs text-slate-500">
                Comparaison multi-enseignes à proximité
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Comparateur de Prix Géolocalisé
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Ne payez jamais plus cher ! Vérifiez en temps réel si le produit que vous tenez est vendu à un meilleur prix
              dans un supermarché voisin à moins de 5 minutes.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 text-xs text-blue-900 shrink-0">
            <div className="font-bold">Magasin actuel :</div>
            <div className="font-black text-sm">{currentStore.name}</div>
          </div>
        </div>
      </div>

      {/* Select product to compare */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {comparisonItems.map((item) => (
          <button
            key={item.barcode}
            onClick={() => {
              triggerHaptic(30);
              setSelectedProductBarcode(item.barcode);
            }}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 transition-all shrink-0 cursor-pointer ${
              selectedProductBarcode === item.barcode
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-700'
            }`}
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.brand}</span>
          </button>
        ))}
      </div>

      {/* Detailed comparison card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
        
        {/* Product title header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-3xl shadow-inner">
              {activeItem.icon}
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {activeItem.brand} · {activeItem.department}
              </div>
              <h3 className="text-lg font-black text-slate-900">
                {activeItem.title}
              </h3>
            </div>
          </div>

          {/* Verdict highlight */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 sm:text-right">
            <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
              Meilleur prix dans le secteur :
            </div>
            <div className="text-xl font-black text-emerald-700 tabular-nums">
              {bestRetailer.price.toFixed(2)} €
            </div>
            <div className="text-xs font-semibold text-emerald-900">
              Chez {bestRetailer.storeName} ({bestRetailer.distance})
            </div>
          </div>
        </div>

        {/* Advice Box */}
        {currentRetailerInTable && (
          <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs">
            <Car className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              {currentRetailerInTable.isBest ? (
                <span className="text-slate-700">
                  <strong className="text-emerald-700 font-bold">Bravo !</strong> Vous êtes actuellement dans le magasin le moins cher pour ce produit ({currentRetailerInTable.storeName} à {currentRetailerInTable.price.toFixed(2)} €).
                </span>
              ) : (
                <span className="text-slate-700">
                  Le produit coûte <strong className="text-slate-900">{currentRetailerInTable.price.toFixed(2)} €</strong> chez vous, mais est vendu à <strong className="text-emerald-700">{bestRetailer.price.toFixed(2)} €</strong> chez {bestRetailer.storeName} ({bestRetailer.distance}). 
                  Économie possible : <strong className="text-emerald-700">{(currentRetailerInTable.price - bestRetailer.price).toFixed(2)} €</strong>.
                </span>
              )}
            </div>
          </div>
        )}

        {/* Comparison Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                <th className="py-3 px-4">Enseigne & Emplacement</th>
                <th className="py-3 px-4">Distance</th>
                <th className="py-3 px-4">Prix Standard</th>
                <th className="py-3 px-4">Prix Promotionnel</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {activeItem.retailers.map((ret, idx) => {
                const targetStore = stores.find(s => s.id === ret.storeId);
                const isCurrentStore = ret.storeId === currentStore.id;

                return (
                  <tr 
                    key={idx}
                    className={`transition-colors ${
                      ret.isBest ? 'bg-emerald-50/50' : isCurrentStore ? 'bg-blue-50/40' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-bold">
                      <div className="flex items-center gap-2">
                        <span>{ret.storeName}</span>
                        {ret.isBest && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-600 text-white">
                            Le - cher
                          </span>
                        )}
                        {isCurrentStore && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">
                            Magasin Actif
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600">
                      {ret.distance}
                    </td>

                    <td className="py-3.5 px-4 text-slate-400 line-through tabular-nums">
                      {ret.originalPrice.toFixed(2)} €
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-black text-slate-900 tabular-nums">
                          {ret.price.toFixed(2)} €
                        </span>
                        <span className="text-[11px] font-bold text-red-600">
                          {ret.discount}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      {targetStore && !isCurrentStore && (
                        <button
                          onClick={() => {
                            triggerHaptic(40);
                            onSwitchStore(targetStore);
                          }}
                          className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                        >
                          Aller chez {targetStore.chain}
                        </button>
                      )}
                      {isCurrentStore && (
                        <span className="text-xs font-bold text-blue-700">
                          ✓ Déjà sélectionné
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};
