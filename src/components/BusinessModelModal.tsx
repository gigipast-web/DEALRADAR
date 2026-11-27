import React from 'react';
import { 
  Building2, 
  Sparkles, 
  DollarSign, 
  Crown, 
  CheckCircle2, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Award,
  X
} from 'lucide-react';

interface BusinessModelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BusinessModelModal: React.FC<BusinessModelModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8">
        
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                Stratégie & Monétisation
              </span>
              <span className="text-xs text-slate-500">
                100% Gratuit pour le consommateur
              </span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">
              Modèle Économique de DealRadar
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Comment transformer une application de détection de promotions en une entreprise scalable et rentable ?
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          
          {/* Pillar 1 */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                <Building2 className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                1. Mises en avant marques (Sponsored Deals)
              </h4>
              <p className="text-slate-600 leading-relaxed">
                Les grandes marques (Danone, Procter & Gamble, L'Oréal, Coca-Cola) financent des bannières sponsorisées pour placer leurs produits en tête de liste dès l'entrée en magasin.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200 text-blue-700 font-semibold">
              Ex: Tag "Mise en avant P&G" sur la lessive Ariel
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <Users className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                2. Partenariats Enseignes & Drive-to-Store
              </h4>
              <p className="text-slate-600 leading-relaxed">
                Les hypermarchés paient au coût par visite qualifiée (CPV) ou par coupon scanné pour attirer les flux de chalands de la galerie marchande directement vers leurs rayons.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200 text-amber-800 font-semibold">
              Conversion directe en caisse
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                <Crown className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                3. Version Premium optionnelle
              </h4>
              <p className="text-slate-600 leading-relaxed">
                Abonnement VIP à 2,99 €/mois offrant des alertes push instantanées illimitées, le scan automatique des tickets de caisse par IA et l'export compta des économies.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200 text-purple-700 font-semibold">
              Optionnel (base 100% gratuite)
            </div>
          </div>

        </div>

        {/* Scalability note */}
        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-900 space-y-1">
          <div className="font-bold flex items-center gap-1.5">
            <Award className="w-4 h-4 text-blue-600" />
            <span>Pourquoi ce modèle est scalable en France et à l'International :</span>
          </div>
          <p className="text-blue-800 leading-relaxed">
            Contrairement à un simple agrégateur de prospectus PDF statiques, la détection automatique à l'entrée du magasin capte le consommateur au moment exact de la décision d'achat (« micro-moment »). C'est l'espace publicitaire le plus valorisé du retail physique.
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs cursor-pointer transition-colors"
        >
          Compris, fermer
        </button>

      </div>
    </div>
  );
};
