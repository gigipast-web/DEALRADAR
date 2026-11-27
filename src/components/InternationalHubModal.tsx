import React from 'react';
import { 
  Globe2, 
  MapPin, 
  CheckCircle2, 
  Sparkles, 
  DollarSign, 
  Barcode, 
  ShieldCheck, 
  Building2, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { CountryCode, CountryMarket } from '../types';
import { INTERNATIONAL_MARKETS } from '../data/storesData';
import { triggerHaptic } from '../utils/barcodeGenerator';

interface InternationalHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCountry: CountryCode;
  onSelectCountry: (code: CountryCode) => void;
}

export const InternationalHubModal: React.FC<InternationalHubModalProps> = ({
  isOpen,
  onClose,
  activeCountry,
  onSelectCountry,
}) => {
  if (!isOpen) return null;

  const currentMarket = INTERNATIONAL_MARKETS[activeCountry] || INTERNATIONAL_MARKETS['FR'];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 flex items-center gap-1">
                <Globe2 className="w-3.5 h-3.5" />
                <span>Portée Mondiale</span>
              </span>
              <span className="text-xs text-slate-500">
                Extension Internationale de DealRadar
              </span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">
              Est-ce valable dans le monde entier ?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              <strong>OUI, absolument.</strong> Le concept est universel et hautement réplicable à l'international.
              Voici l'analyse technique, commerciale et le simulateur par pays.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-1">
          
          {/* Quick Country Switcher Bar */}
          <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                Tester l'application dans un autre pays en 1 clic :
              </span>
              <span className="text-[11px] text-slate-300">
                Marché actuel : <strong className="text-amber-300">{currentMarket.flag} {currentMarket.name} ({currentMarket.currencyCode})</strong>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {Object.values(INTERNATIONAL_MARKETS).map((market) => {
                const isSelected = market.code === activeCountry;
                return (
                  <button
                    key={market.code}
                    onClick={() => {
                      triggerHaptic([30, 60]);
                      onSelectCountry(market.code as CountryCode);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-blue-600 border-blue-400 text-white ring-2 ring-blue-400/40'
                        : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    <div className="text-xl mb-1">{market.flag}</div>
                    <div className="text-xs font-bold truncate">{market.name}</div>
                    <div className="text-[10px] opacity-75 mt-0.5">{market.currency} ({market.currencyCode})</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Pillars of Worldwide Applicability */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            
            {/* 1. Universal GPS */}
            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <MapPin className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                1. Géolocalisation Universelle
              </h4>
              <p className="text-slate-700 leading-relaxed">
                Le GPS et le <em>Geofencing</em> (détection d'entrée dans un périmètre de 50 mètres) fonctionnent de manière identique sur tous les smartphones (iOS & Android) en Europe, aux États-Unis, en Asie ou en Amérique Latine. Les coordonnées de chaque magasin sont fournies par les cartographies mondiales (Google Places, OpenStreetMap).
              </p>
            </div>

            {/* 2. Global Barcode Standards */}
            <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                <Barcode className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                2. Standards de Code-Barres Mondiaux (GS1)
              </h4>
              <p className="text-slate-700 leading-relaxed">
                Tous les produits de la grande distribution sont immatriculés par l'organisme mondial <strong>GS1</strong>. L'application lit indifféremment le standard <strong>EAN-13</strong> (Europe, Asie, Amérique du Sud) et le standard <strong>UPC-A</strong> (USA, Canada), garantissant une compatibilité totale en rayon.
              </p>
            </div>

            {/* 3. Data Ingestion Across Markets */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold">
                <Layers className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                3. Récupération des Réductions par Pays
              </h4>
              <ul className="text-slate-700 space-y-1 list-disc list-inside">
                <li><strong>USA / Canada :</strong> C'est le paradis du couponing (+100 Mds$ de marché). APIs directes matures (Kroger API, Target Circle, Quotient, Catalina, Ibotta).</li>
                <li><strong>Europe (FR, DE, ES, IT, UK) :</strong> Prospectus hebdomadaires numérisés (APIs type Tiendeo, Bonial), flux des programmes de fidélité (Payback, Clubcard, Pass).</li>
                <li><strong>Asie (Japon, Corée) :</strong> Intégration QR Code et portefeuilles numériques.</li>
              </ul>
            </div>

            {/* 4. Business Scalability */}
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-bold">
                <Building2 className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                4. Marques Internationales
              </h4>
              <p className="text-slate-700 leading-relaxed">
                Les annonceurs prêts à sponsoriser les offres sont les mêmes multinationales sur tous les continents : <strong>Procter & Gamble</strong> (Ariel, Tide, Pampers), <strong>Unilever</strong>, <strong>Danone</strong>, <strong>Nestlé</strong>, <strong>Coca-Cola</strong>, <strong>L'Oréal</strong>. Un accord commercial global peut se déployer pays par pays.
              </p>
            </div>

          </div>

          {/* Regional specificities comparison table */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
            <div className="bg-slate-100 p-3 font-bold text-slate-800 border-b border-slate-200 flex items-center justify-between">
              <span>Comparatif des marchés cibles pour PromoRadar</span>
              <span className="text-slate-500 font-normal">Potentiel de déploiement</span>
            </div>
            <div className="divide-y divide-slate-100">
              <div className="p-3 grid grid-cols-1 sm:grid-cols-4 gap-2 items-center">
                <div className="font-bold flex items-center gap-1.5 text-slate-900">
                  <span>🇫🇷 France</span>
                </div>
                <div className="text-slate-600 sm:col-span-2">
                  Lancement initial idéal : hypermarchés denses, fort attachement aux cartes de fidélité, encadrement Egalim (max -34% sur l’alimentaire).
                </div>
                <div className="text-emerald-700 font-bold sm:text-right">
                  Phase 1 (Actuelle)
                </div>
              </div>

              <div className="p-3 grid grid-cols-1 sm:grid-cols-4 gap-2 items-center bg-slate-50/50">
                <div className="font-bold flex items-center gap-1.5 text-slate-900">
                  <span>🇺🇸 États-Unis</span>
                </div>
                <div className="text-slate-600 sm:col-span-2">
                  Plus grand marché mondial. Pas de plafond légal : offres BOGO (1 acheté = 1 gratuit), coupons constructeurs cumulables.
                </div>
                <div className="text-blue-700 font-bold sm:text-right">
                  Potentiel x10 (Phase 2)
                </div>
              </div>

              <div className="p-3 grid grid-cols-1 sm:grid-cols-4 gap-2 items-center">
                <div className="font-bold flex items-center gap-1.5 text-slate-900">
                  <span>🇬🇧 Royaume-Uni</span>
                </div>
                <div className="text-slate-600 sm:col-span-2">
                  Pionniers des prix réservés aux membres (Tesco Clubcard Prices, Sainsbury's Nectar). L'application devient indispensable pour ne pas surpayer.
                </div>
                <div className="text-blue-700 font-bold sm:text-right">
                  Très forte adoption
                </div>
              </div>

              <div className="p-3 grid grid-cols-1 sm:grid-cols-4 gap-2 items-center bg-slate-50/50">
                <div className="font-bold flex items-center gap-1.5 text-slate-900">
                  <span>🇩🇪 Allemagne & 🇪🇸 Espagne</span>
                </div>
                <div className="text-slate-600 sm:col-span-2">
                  Écosystème Payback ultra-populaire en Allemagne (REWE, DM, Edeka). Essor du hard-discount et des supermarchés de proximité (Mercadona).
                </div>
                <div className="text-blue-700 font-bold sm:text-right">
                  Extension Europe
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500">
            Sélectionné : <strong className="text-slate-900">{currentMarket.flag} {currentMarket.name}</strong> ({currentMarket.stores.length} magasins de démonstration configurés)
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs cursor-pointer transition-colors"
          >
            Fermer et explorer l'application
          </button>
        </div>

      </div>
    </div>
  );
};
