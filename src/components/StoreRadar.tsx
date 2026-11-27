import React, { useState } from 'react';
import { Store, StoreCategory } from '../types';
import { 
  Radio, 
  MapPin, 
  Navigation, 
  Check, 
  Clock, 
  Tag, 
  ChevronRight,
  Sparkles,
  Compass,
  Footprints,
  Layers
} from 'lucide-react';
import { triggerHaptic } from '../utils/barcodeGenerator';

interface StoreRadarProps {
  stores: Store[];
  currentStore: Store;
  onSelectStore: (store: Store) => void;
}

export const StoreRadar: React.FC<StoreRadarProps> = ({
  stores,
  currentStore,
  onSelectStore,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isSimulatingWalk, setIsSimulatingWalk] = useState<boolean>(false);
  const [gpsStatus, setGpsStatus] = useState<'simulated' | 'locating' | 'real'>('simulated');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number }>({
    lat: currentStore.coordinates.lat,
    lng: currentStore.coordinates.lng,
  });

  const categories: { key: string; label: string }[] = [
    { key: 'all', label: 'Toutes les enseignes' },
    { key: 'Supermarché', label: 'Supermarchés & Hyper' },
    { key: 'Sport', label: 'Sport & Outdoor' },
    { key: 'Beauté & Santé', label: 'Beauté & Parfumerie' },
    { key: 'High-Tech & Culture', label: 'High-Tech & Culture' },
    { key: 'Bricolage & Maison', label: 'Bricolage & Maison' },
    { key: 'Mode & Vêtements', label: 'Mode & Chaussures' },
  ];

  const filteredStores = stores.filter(
    (s) => selectedCategory === 'all' || s.category === selectedCategory
  );

  const handleStoreEntry = (store: Store) => {
    triggerHaptic([40, 80, 40]);
    onSelectStore(store);
    setUserCoords({ lat: store.coordinates.lat, lng: store.coordinates.lng });
  };

  const handleRealGps = () => {
    if (!navigator.geolocation) {
      alert("La géolocalisation n'est pas supportée par ce navigateur.");
      return;
    }
    setGpsStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGpsStatus('real');
      },
      () => {
        // Fallback gracefully to simulated
        setGpsStatus('simulated');
      },
      { timeout: 8000 }
    );
  };

  const simulateWalkingAround = () => {
    setIsSimulatingWalk(true);
    let nextIndex = (stores.findIndex(s => s.id === currentStore.id) + 1) % stores.length;
    const interval = setInterval(() => {
      handleStoreEntry(stores[nextIndex]);
      nextIndex = (nextIndex + 1) % stores.length;
    }, 4500);

    setTimeout(() => {
      clearInterval(interval);
      setIsSimulatingWalk(false);
    }, 14000);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner explaining the core premise */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 rounded-2xl p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">
                  Radar Géolocalisé & Détection Automatique
                </h2>
                <span className="bg-blue-100 text-blue-800 text-[11px] font-bold px-2 py-0.5 rounded-full">
                  Zone Commerciale Vélizy / Grand Val
                </span>
              </div>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                DealRadar scanne en permanence votre position. Dès que vous franchissez les portes d'un magasin,
                les promotions de l'enseigne s'affichent automatiquement sans aucune manipulation requise.
              </p>
            </div>
          </div>

          {/* Quick controls */}
          <div className="flex flex-wrap items-center gap-2 self-start md:self-center shrink-0">
            <button
              onClick={handleRealGps}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors cursor-pointer ${
                gpsStatus === 'real'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>{gpsStatus === 'real' ? 'GPS réel actif' : 'Activer mon GPS réel'}</span>
            </button>

            <button
              onClick={simulateWalkingAround}
              disabled={isSimulatingWalk}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Footprints className="w-3.5 h-3.5" />
              <span>{isSimulatingWalk ? 'Marche en cours...' : 'Simuler une balade shopping'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Visual Radar Mockup Container */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl border border-slate-800">
        {/* Background circular radar grid */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <div className="w-[200px] h-[200px] rounded-full border border-blue-400"></div>
          <div className="w-[360px] h-[360px] rounded-full border border-blue-400"></div>
          <div className="w-[520px] h-[520px] rounded-full border border-blue-400"></div>
          <div className="w-[680px] h-[680px] rounded-full border border-blue-400"></div>
          <div className="absolute w-full h-[1px] bg-blue-400/40"></div>
          <div className="absolute h-full w-[1px] bg-blue-400/40"></div>
        </div>

        {/* Rotating sweep line */}
        <div 
          className="absolute inset-0 pointer-events-none origin-center opacity-30"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0deg, rgba(59, 130, 246, 0.4) 30deg, transparent 60deg)',
            animation: 'spin 6s linear infinite'
          }}
        ></div>

        {/* Foreground Content */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-wider text-blue-400 mb-1 flex items-center gap-2">
              <Radio className="w-4 h-4 animate-ping" />
              <span>Votre position actuelle</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-white flex items-center gap-3">
              <span>Dans le magasin :</span>
              <span className="px-3 py-1 rounded-xl bg-blue-600 text-white font-black text-lg sm:text-xl shadow-md border border-blue-400/40">
                {currentStore.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Rayon de détection: <span className="text-amber-300 font-bold">50 mètres</span> · 
              Réductions synchronisées en temps réel · {currentStore.activePromosCount} promotions immédiates
            </p>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-3 border border-slate-700/80 text-xs self-start md:self-center">
            <div className="text-slate-400 font-medium">Programme fidélité associé :</div>
            <div className="text-white font-bold text-sm mt-0.5">{currentStore.loyaltyCardName}</div>
            <div className="text-emerald-400 text-[11px] mt-0.5">✓ Carte active prête en caisse</div>
          </div>
        </div>

        {/* Stores nearby mini radar grid */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stores.slice(0, 4).map((s) => {
            const isCurrent = s.id === currentStore.id;
            return (
              <button
                key={s.id}
                onClick={() => handleStoreEntry(s)}
                className={`p-3 rounded-2xl text-left transition-all border cursor-pointer relative overflow-hidden ${
                  isCurrent
                    ? 'bg-blue-600/90 border-blue-400 text-white shadow-lg ring-2 ring-blue-400/40'
                    : 'bg-slate-800/80 border-slate-700/80 text-slate-200 hover:bg-slate-700 hover:border-slate-600'
                }`}
              >
                {isCurrent && (
                  <span className="absolute top-2 right-2 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                  </span>
                )}
                <div className="text-xs font-bold truncate">{s.name}</div>
                <div className="text-[11px] opacity-80 mt-0.5">
                  {isCurrent ? '📍 Vous y êtes' : `À ${s.distanceMeters} m`}
                </div>
                <div className="mt-2 text-xs font-extrabold text-amber-300">
                  {s.activePromosCount} promos
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category selector */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setSelectedCategory(c.key)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === c.key
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Detailed Store Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStores.map((store) => {
          const isCurrent = store.id === currentStore.id;
          return (
            <div
              key={store.id}
              className={`rounded-2xl border transition-all p-5 flex flex-col justify-between ${
                isCurrent
                  ? 'bg-blue-50/70 border-blue-300 ring-2 ring-blue-500/20 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="text-xs font-semibold text-slate-500">
                      {store.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-0.5">
                      {store.name}
                    </h3>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      isCurrent
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {isCurrent ? 'Magasin Actif' : `À ${store.distanceMeters} m`}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 mb-4">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{store.address}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{store.openStatus} · {store.hours}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-blue-700 font-semibold">
                    <Tag className="w-3.5 h-3.5 shrink-0" />
                    <span>{store.activePromosCount} réductions en cours</span>
                  </div>
                </div>

                {/* Sample promos teaser */}
                <div className="bg-slate-50 rounded-xl p-2.5 mb-4 border border-slate-100 space-y-1 text-xs">
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Aperçu des offres :
                  </div>
                  {store.promotions.slice(0, 2).map((p) => (
                    <div key={p.id} className="flex items-center justify-between gap-2 text-slate-700">
                      <span className="truncate">{p.title}</span>
                      <span className="font-bold text-red-600 shrink-0">{p.discountBadge}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action button */}
              <div>
                {isCurrent ? (
                  <div className="w-full py-2.5 rounded-xl bg-blue-100 text-blue-800 font-bold text-xs text-center flex items-center justify-center gap-1.5">
                    <Check className="w-4 h-4" />
                    <span>Vous êtes dans ce magasin</span>
                  </div>
                ) : (
                  <button
                    onClick={() => handleStoreEntry(store)}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Footprints className="w-3.5 h-3.5" />
                    <span>Simuler l'entrée chez {store.chain}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
