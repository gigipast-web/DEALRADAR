import React, { useState } from 'react';
import { Download, Smartphone, Share, PlusSquare, Monitor, X, CheckCircle2 } from 'lucide-react';
import { usePWAInstall, useOnlineStatus } from '../hooks/usePWAInstall';
import { triggerHaptic } from '../utils/barcodeGenerator';

interface PWAInstallButtonProps {
  brandName?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  brandName = 'DealRadar',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showInstallGuide, setShowInstallGuide] = useState(false);

  // Suppress when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    triggerHaptic(40);
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) {
        setShowInstallGuide(true);
      }
      return;
    }
    setShowInstallGuide(true);
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
        title={`Installer ${brandName} sur votre téléphone ou ordinateur`}
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>Installer l'appli</span>
      </button>

      {showInstallGuide && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 text-slate-900">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-700 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black tracking-tight text-slate-900">
                    Installer {brandName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Accès instantané depuis votre écran d'accueil
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowInstallGuide(false)}
                aria-label="Fermer"
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3 text-xs text-slate-700">
                <div className="font-bold text-slate-900">Installation sur iPhone / iPad (Safari) :</div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">1</span>
                  <span className="flex items-center gap-1 flex-wrap">
                    Appuyez sur le bouton <Share className="w-3.5 h-3.5 text-blue-600 inline" /> <strong>Partager</strong> dans la barre de Safari.
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">2</span>
                  <span className="flex items-center gap-1 flex-wrap">
                    Faites défiler et touchez <PlusSquare className="w-3.5 h-3.5 text-blue-600 inline" /> <strong>Sur l'écran d'accueil</strong>.
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">3</span>
                  <span>Confirmez en appuyant sur <strong>Ajouter</strong>.</span>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-xs text-slate-700">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2.5">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-emerald-600" />
                    <span>Android (Chrome / Edge) :</span>
                  </div>
                  <p>
                    Ouvrez le menu <strong>⋮</strong> en haut à droite de votre navigateur puis sélectionnez <strong>« Installer l'application »</strong> ou <strong>« Ajouter à l'écran d'accueil »</strong>.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2.5">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Monitor className="w-4 h-4 text-blue-600" />
                    <span>Ordinateur (Chrome / Edge) :</span>
                  </div>
                  <p>
                    Cliquez sur l'icône d'installation dans la barre d'adresse en haut à droite (ou ouvrez l'application dans un onglet dédié hors de l'aperçu intégré).
                  </p>
                </div>

                <div className="flex items-center gap-2 text-emerald-700 font-semibold px-1">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Compatible mode hors-ligne pour vos cartes de fidélité en magasin.</span>
                </div>
              </div>
            )}

            <button
              onClick={() => setShowInstallGuide(false)}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs cursor-pointer transition-colors"
            >
              Compris
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white shadow-lg">
      <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
      <span>Mode hors-ligne — Cartes et promos en cache disponibles</span>
    </div>
  );
};
