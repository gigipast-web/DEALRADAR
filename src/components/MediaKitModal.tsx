import React, { useState } from 'react';
import { Download, Copy, Check, Image as ImageIcon, Sparkles, X } from 'lucide-react';
import adCampaignImg from '../assets/images/dealradar_ad_campaign_1795788213331.jpg';

interface MediaKitModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandName?: string;
}

const PRESENTATION_COPY = `DealRadar — Ne passez plus jamais à côté d'une réduction en magasin.

Comme un « Shazam des réductions », DealRadar détecte automatiquement le magasin dans lequel vous entrez grâce à la géolocalisation et vous affiche instantanément toutes les économies disponibles autour de vous : remises immédiates, offres 2 achetés = 1 offert, bons de réduction activables, offres de remboursement, cagnottes fidélité et prix réservés aux membres.

✓ Détection automatique du magasin dès l'entrée
✓ Scanner de codes-barres en rayon & comparateur de prix local
✓ Toutes vos cartes de fidélité centralisées en caisse
✓ Alertes personnalisées & suivi des économies réalisées
✓ 100 % gratuit pour les consommateurs (France & International)`;

export const MediaKitModal: React.FC<MediaKitModalProps> = ({
  isOpen,
  onClose,
  brandName = 'DealRadar',
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(PRESENTATION_COPY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-5 my-8 max-h-[90vh] flex flex-col">
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 flex items-center gap-1">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Campagne & Présentation</span>
              </span>
              <span className="text-xs text-slate-500">Visuel 16:9 prêt à publier</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Visuel publicitaire & Texte de présentation ({brandName})
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Fermer"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-5 pr-1">
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
            <img
              src={adCampaignImg}
              alt="Visuel publicitaire DealRadar en magasin"
              referrerPolicy="no-referrer"
              className="w-full aspect-video object-cover block"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div className="text-xs text-slate-600">
              <div className="font-bold text-slate-900">Visuel haute définition (16:9)</div>
              <div>Idéal pour vos publicités, réseaux sociaux et présentation produit.</div>
            </div>
            <a
              href={adCampaignImg}
              download="dealradar-publicite.jpg"
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors shadow-xs"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger l'image</span>
            </a>
          </div>

          <div className="border border-slate-200 rounded-2xl p-4 space-y-3 bg-white">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Texte de présentation associé</span>
              </div>
              <button
                onClick={handleCopyText}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copié !</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copier le texte</span>
                  </>
                )}
              </button>
            </div>
            <pre className="text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
              {PRESENTATION_COPY}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
