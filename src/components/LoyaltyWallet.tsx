import React, { useState } from 'react';
import { LoyaltyCard, Store } from '../types';
import { 
  CreditCard, 
  Plus, 
  Sparkles, 
  Check, 
  Maximize2, 
  Sun, 
  X,
  Wallet,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { SvgBarcode, triggerHaptic } from '../utils/barcodeGenerator';

interface LoyaltyWalletProps {
  cards: LoyaltyCard[];
  currentStore: Store;
  onAddCard: (card: LoyaltyCard) => void;
}

export const LoyaltyWallet: React.FC<LoyaltyWalletProps> = ({
  cards,
  currentStore,
  onAddCard,
}) => {
  const [fullscreenCard, setFullscreenCard] = useState<LoyaltyCard | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newStoreName, setNewStoreName] = useState('');
  const [newProgramName, setNewProgramName] = useState('');
  const [newCardNumber, setNewCardNumber] = useState('');

  // Find if current store has a matching card
  const activeMatchingCard = cards.find(
    (c) => c.storeId === currentStore.id || c.storeName.toLowerCase().includes(currentStore.chain.toLowerCase())
  );

  // Sort cards so the active store card is placed first
  const sortedCards = [...cards].sort((a, b) => {
    if (a.id === activeMatchingCard?.id) return -1;
    if (b.id === activeMatchingCard?.id) return 1;
    return 0;
  });

  const totalPot = cards.reduce((acc, c) => acc + c.balanceEuros, 0);

  const handleOpenFullscreen = (card: LoyaltyCard) => {
    triggerHaptic(40);
    setFullscreenCard(card);
  };

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStoreName.trim() || !newCardNumber.trim()) return;

    const brandColors = ['#004e9a', '#0082c3', '#0066b2', '#047857', '#d97706', '#be123c'];
    const randomColor = brandColors[Math.floor(Math.random() * brandColors.length)];

    const created: LoyaltyCard = {
      id: `card-${Date.now()}`,
      storeId: newStoreName.toLowerCase().replace(/\s+/g, '-'),
      storeName: newStoreName,
      programName: newProgramName || `Fidélité ${newStoreName}`,
      cardNumber: newCardNumber,
      barcode: newCardNumber.replace(/\s+/g, ''),
      balanceEuros: 5.00,
      points: 250,
      tier: 'Membre',
      brandColor: randomColor,
      accentColor: '#ffffff',
      logoInitial: newStoreName.charAt(0).toUpperCase(),
      expiresDate: '12/29',
    };

    onAddCard(created);
    setShowAddModal(false);
    setNewStoreName('');
    setNewProgramName('');
    setNewCardNumber('');
    triggerHaptic([30, 50]);
  };

  return (
    <div className="space-y-6">
      
      {/* Wallet Summary Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                Portefeuille Universel
              </span>
              <span className="text-xs text-slate-500">
                Détection automatique de la bonne carte selon le magasin
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Toutes vos cartes de fidélité centralisées
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Fini les cartes en plastique oubliées et les dizaines d'applications à ouvrir !
              Dès que vous entrez chez {currentStore.name}, la bonne carte est propulsée en tête avec son code-barres caisse.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-right">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                Total cagnottes cumulées :
              </div>
              <div className="text-xl font-black text-emerald-700 tabular-nums">
                {totalPot.toFixed(2)} €
              </div>
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter une carte</span>
            </button>
          </div>
        </div>

        {/* Highlight if current store matches a card */}
        {activeMatchingCard && (
          <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center font-black text-lg">
                {activeMatchingCard.logoInitial}
              </div>
              <div>
                <div className="text-xs text-blue-200 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Carte active pour le magasin actuel ({currentStore.name})
                </div>
                <div className="text-base font-bold text-white">
                  {activeMatchingCard.programName} · {activeMatchingCard.tier}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right sm:text-left">
                <div className="text-xs text-blue-200">Cagnotte disponible</div>
                <div className="text-lg font-black text-amber-300 tabular-nums">
                  {activeMatchingCard.balanceEuros.toFixed(2)} €
                </div>
              </div>
              <button
                onClick={() => handleOpenFullscreen(activeMatchingCard)}
                className="px-3.5 py-2 bg-white text-blue-900 hover:bg-blue-50 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Biper en caisse</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {sortedCards.map((card) => {
          const isCurrentActive = card.id === activeMatchingCard?.id;

          return (
            <div
              key={card.id}
              className={`rounded-3xl border transition-all overflow-hidden flex flex-col justify-between shadow-xs ${
                isCurrentActive
                  ? 'border-blue-400 ring-2 ring-blue-500/30'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
              style={{
                background: `linear-gradient(135deg, ${card.brandColor} 0%, #09090b 130%)`
              }}
            >
              {/* Card Face */}
              <div className="p-6 text-white space-y-4">
                
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center font-black text-base border border-white/20">
                      {card.logoInitial}
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold tracking-tight">
                        {card.storeName}
                      </h3>
                      <div className="text-xs text-white/70">
                        {card.programName}
                      </div>
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/10 backdrop-blur-md border border-white/20">
                    {card.tier}
                  </span>
                </div>

                {/* Card Number */}
                <div className="font-mono text-base font-bold tracking-widest text-white/90 pt-2">
                  {card.cardNumber}
                </div>

                {/* Balance and Points */}
                <div className="pt-2 flex items-center justify-between border-t border-white/15 text-xs">
                  <div>
                    <div className="text-white/60">Cagnotte fidélité</div>
                    <div className="text-base font-black text-amber-300 tabular-nums">
                      {card.balanceEuros.toFixed(2)} €
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white/60">Points cumulés</div>
                    <div className="text-sm font-bold text-white tabular-nums">
                      {card.points} pts
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Barcode Strip */}
              <div className="bg-white p-4 flex flex-col items-center justify-center space-y-2 border-t border-slate-100">
                <SvgBarcode value={card.barcode} width={240} height={55} />
                <button
                  onClick={() => handleOpenFullscreen(card)}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Plein écran (luminosité max pour caisse)</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Fullscreen Cashier Scanner View */}
      {fullscreenCard && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col justify-between p-6 sm:p-10 select-none animate-in fade-in">
          
          {/* Top Bar with brightness note */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-800">
              <Sun className="w-5 h-5 text-amber-500 animate-spin" style={{ animationDuration: '10s' }} />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Mode Présentation Caisse · Luminosité Maximale
              </span>
            </div>
            <button
              onClick={() => setFullscreenCard(null)}
              className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-lg cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Centered Large Barcode for cashier laser */}
          <div className="max-w-md mx-auto w-full text-center space-y-6">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                {fullscreenCard.storeName}
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-2">
                {fullscreenCard.programName}
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Tenez l'écran face à la douchette ou au lecteur optique de la caisse.
              </p>
            </div>

            {/* Huge Barcode Container */}
            <div className="p-6 bg-white border-4 border-slate-950 rounded-3xl shadow-xl flex flex-col items-center justify-center">
              <SvgBarcode value={fullscreenCard.barcode} width={340} height={120} />
            </div>

            <div className="font-mono text-xl font-bold tracking-widest text-slate-900">
              {fullscreenCard.cardNumber}
            </div>

            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs">
              <span className="font-bold text-emerald-900">Cagnotte déductible de votre ticket :</span>
              <span className="text-lg font-black text-emerald-700 tabular-nums">{fullscreenCard.balanceEuros.toFixed(2)} €</span>
            </div>
          </div>

          {/* Bottom dismiss */}
          <div className="max-w-md mx-auto w-full">
            <button
              onClick={() => setFullscreenCard(null)}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-sm cursor-pointer shadow-lg"
            >
              Terminé (revenir au portefeuille)
            </button>
          </div>

        </div>
      )}

      {/* Add new card modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-900">
                Ajouter une carte de fidélité
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700 text-base font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCard} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nom de l'enseigne
                </label>
                <input
                  type="text"
                  placeholder="Ex: Auchan, Lidl, Monoprix, Castorama..."
                  value={newStoreName}
                  onChange={(e) => setNewStoreName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nom du programme (optionnel)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Carte Waaoh, Club Plus..."
                  value={newProgramName}
                  onChange={(e) => setNewProgramName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Numéro de carte ou code-barres (13 chiffres)
                </label>
                <input
                  type="text"
                  placeholder="Ex: 9135284076194"
                  value={newCardNumber}
                  onChange={(e) => setNewCardNumber(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl cursor-pointer"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
