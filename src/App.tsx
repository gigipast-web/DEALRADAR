import React, { useState } from 'react';
import { 
  Store, 
  Promotion, 
  CartItem, 
  LoyaltyCard, 
  TrackedAlert, 
  SavingsRecord,
  CountryCode
} from './types';
import { 
  STORES_DATABASE, 
  INITIAL_LOYALTY_CARDS, 
  INITIAL_TRACKED_ALERTS, 
  INITIAL_SAVINGS_HISTORY,
  INTERNATIONAL_MARKETS
} from './data/storesData';
import { Header, ActiveTab } from './components/Header';
import { StoreEntranceBanner } from './components/StoreEntranceBanner';
import { StoreRadar } from './components/StoreRadar';
import { PromotionsFeed } from './components/PromotionsFeed';
import { BarcodeScanner } from './components/BarcodeScanner';
import { PriceComparator } from './components/PriceComparator';
import { LoyaltyWallet } from './components/LoyaltyWallet';
import { SavingsTracker } from './components/SavingsTracker';
import { CustomAlerts } from './components/CustomAlerts';
import { BusinessModelModal } from './components/BusinessModelModal';
import { ShoppingListModal } from './components/ShoppingListModal';
import { StoreSwitcherModal } from './components/StoreSwitcherModal';
import { InternationalHubModal } from './components/InternationalHubModal';
import { BrandNamingModal } from './components/BrandNamingModal';
import { MediaKitModal } from './components/MediaKitModal';
import { PWAInstallButton, OfflineIndicator } from './components/PWAInstallButton';
import { 
  Radio, 
  Tag, 
  Barcode, 
  ArrowLeftRight, 
  CreditCard, 
  Sparkles, 
  Bell, 
  Info,
  ShieldCheck,
  CheckCircle2,
  Globe2,
  Image as ImageIcon
} from 'lucide-react';
import { triggerHaptic } from './utils/barcodeGenerator';

export default function App() {
  const [activeCountry, setActiveCountry] = useState<CountryCode>('FR');
  const [brandName, setBrandName] = useState<string>('DealRadar');
  const [brandTagline, setBrandTagline] = useState<string>('The In-Store Deal Detector');
  const [activeTab, setActiveTab] = useState<ActiveTab>('promos');
  const [stores, setStores] = useState<Store[]>(STORES_DATABASE);
  const [currentStore, setCurrentStore] = useState<Store>(STORES_DATABASE[0]); // Carrefour
  const [showEntranceBanner, setShowEntranceBanner] = useState<boolean>(true);
  const [loyaltyCards, setLoyaltyCards] = useState<LoyaltyCard[]>(INITIAL_LOYALTY_CARDS);
  const [trackedAlerts, setTrackedAlerts] = useState<TrackedAlert[]>(INITIAL_TRACKED_ALERTS);
  const [savingsHistory, setSavingsHistory] = useState<SavingsRecord[]>(INITIAL_SAVINGS_HISTORY);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [preselectedBarcode, setPreselectedBarcode] = useState<string | undefined>(undefined);

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBusinessModelOpen, setIsBusinessModelOpen] = useState(false);
  const [isStoreSwitcherOpen, setIsStoreSwitcherOpen] = useState(false);
  const [isInternationalModalOpen, setIsInternationalModalOpen] = useState(false);
  const [isBrandNamingOpen, setIsBrandNamingOpen] = useState(false);
  const [isMediaKitOpen, setIsMediaKitOpen] = useState(false);

  const handleSelectBrandName = (name: string, tagline: string) => {
    setBrandName(name);
    setBrandTagline(tagline);
    triggerHaptic([40, 80]);
  };

  // Handle country market switch
  const handleSelectCountry = (country: CountryCode) => {
    setActiveCountry(country);
    const targetMarket = INTERNATIONAL_MARKETS[country] || INTERNATIONAL_MARKETS['FR'];
    setStores(targetMarket.stores);
    if (targetMarket.stores.length > 0) {
      setCurrentStore(targetMarket.stores[0]);
    }
    setLoyaltyCards(targetMarket.loyaltyCards);
    setCartItems([]);
    setShowEntranceBanner(true);
    triggerHaptic([50, 100]);
  };

  // Handle store switch (simulating customer walking in)
  const handleSelectStore = (newStore: Store) => {
    setCurrentStore(newStore);
    setShowEntranceBanner(true);
    triggerHaptic([40, 80, 40]);
  };

  // Cart operations
  const handleAddToCart = (promo: Promotion) => {
    triggerHaptic(40);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.promotion.id === promo.id);
      if (existing) {
        return prev.map((item) =>
          item.promotion.id === promo.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          promotion: promo,
          quantity: 1,
          storeId: currentStore.id,
          storeName: currentStore.name,
        },
      ];
    });
  };

  const handleAddMultiplePromos = (promos: Promotion[]) => {
    promos.forEach((p) => handleAddToCart(p));
  };

  const handleUpdateQuantity = (promoId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.promotion.id === promoId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (promoId: string) => {
    setCartItems((prev) => prev.filter((item) => item.promotion.id !== promoId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCheckoutCart = () => {
    if (cartItems.length === 0) return;
    const totalSaved = cartItems.reduce(
      (sum, item) => sum + item.promotion.savingsAmount * item.quantity,
      0
    );
    const totalSpent = cartItems.reduce(
      (sum, item) => sum + item.promotion.discountedPrice * item.quantity,
      0
    );
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const newRecord: SavingsRecord = {
      id: `rec-${Date.now()}`,
      date: "Aujourd'hui, à l'instant",
      storeName: currentStore.name,
      storeId: currentStore.id,
      itemsCount: count,
      totalSaved: totalSaved,
      totalSpent: totalSpent,
    };

    setSavingsHistory((prev) => [newRecord, ...prev]);
    setCartItems([]);
  };

  // Loyalty Card operations
  const handleAddLoyaltyCard = (card: LoyaltyCard) => {
    setLoyaltyCards((prev) => [card, ...prev]);
  };

  // Alert operations
  const handleAddAlert = (alert: TrackedAlert) => {
    setTrackedAlerts((prev) => [alert, ...prev]);
  };

  const handleDeleteAlert = (id: string) => {
    setTrackedAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleToggleAlert = (id: string) => {
    setTrackedAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isActive: !a.isActive } : a))
    );
  };

  const handleOpenScannerForBarcode = (barcode: string) => {
    setPreselectedBarcode(barcode);
    setActiveTab('scanner');
  };

  const totalCartSavings = cartItems.reduce(
    (acc, item) => acc + item.promotion.savingsAmount * item.quantity,
    0
  );
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* 3-Zone Standard Top Navigation */}
      <Header
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currentStore={currentStore}
        activeCountry={activeCountry}
        brandName={brandName}
        tagline={brandTagline}
        cartCount={totalCartCount}
        totalCartSavings={totalCartSavings}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenBusinessModel={() => setIsBusinessModelOpen(true)}
        onSelectStoreOpen={() => setIsStoreSwitcherOpen(true)}
        onOpenInternationalModal={() => setIsInternationalModalOpen(true)}
        onOpenBrandNaming={() => setIsBrandNamingOpen(true)}
      />

      {/* Reactive GPS Store Arrival Banner ("Bienvenue chez Carrefour !" / "Welcome to Walmart !") */}
      {showEntranceBanner && (
        <StoreEntranceBanner
          store={currentStore}
          onViewPromos={() => {
            setActiveTab('promos');
            setShowEntranceBanner(false);
          }}
          onDismiss={() => setShowEntranceBanner(false)}
          onAddAllTopDeals={handleAddMultiplePromos}
        />
      )}

      {/* Secondary quick bar with user alerts shortcut & international status */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="font-semibold text-slate-800">Mode GPS Actif :</span>
            <span className="truncate">
              {INTERNATIONAL_MARKETS[activeCountry]?.cityName || 'Zone Retail'} · Rayon 50m
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap justify-end">
            <PWAInstallButton brandName={brandName} />

            <button
              onClick={() => setIsBrandNamingOpen(true)}
              className="flex items-center gap-1.5 font-bold text-amber-900 bg-amber-100 hover:bg-amber-200 px-2.5 py-1 rounded-lg border border-amber-300 transition-colors cursor-pointer shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>🇺🇸 Quel nom en anglais US ?</span>
            </button>

            <button
              onClick={() => setIsMediaKitOpen(true)}
              className="flex items-center gap-1.5 font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200/80 hover:bg-indigo-100 transition-colors cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Visuel & Pub</span>
            </button>

            <button
              onClick={() => setIsInternationalModalOpen(true)}
              className="hidden sm:flex items-center gap-1.5 font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200/80 hover:bg-blue-100 transition-colors cursor-pointer"
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>Valable dans le monde entier ?</span>
            </button>

            <button
              onClick={() => setActiveTab('alerts')}
              className={`hidden md:flex items-center gap-1.5 font-semibold transition-colors cursor-pointer ${
                activeTab === 'alerts' ? 'text-blue-700' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Bell className="w-3.5 h-3.5 text-amber-500" />
              <span>Mes alertes ({trackedAlerts.filter(a => a.isActive).length})</span>
            </button>

            <button
              onClick={() => setIsBusinessModelOpen(true)}
              className="text-slate-500 hover:text-blue-700 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Modèle économique</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {activeTab === 'promos' && (
          <PromotionsFeed
            currentStore={currentStore}
            onAddToCart={handleAddToCart}
            cartItems={cartItems}
            onOpenScannerForProduct={handleOpenScannerForBarcode}
            onOpenWallet={() => setActiveTab('wallet')}
          />
        )}

        {activeTab === 'radar' && (
          <StoreRadar
            stores={stores}
            currentStore={currentStore}
            onSelectStore={(st) => {
              handleSelectStore(st);
              setActiveTab('promos');
            }}
          />
        )}

        {activeTab === 'scanner' && (
          <BarcodeScanner
            currentStore={currentStore}
            allStores={stores}
            onAddToCart={handleAddToCart}
            preselectedBarcode={preselectedBarcode}
          />
        )}

        {activeTab === 'comparator' && (
          <PriceComparator
            stores={stores}
            currentStore={currentStore}
            onSwitchStore={(st) => {
              handleSelectStore(st);
              setActiveTab('promos');
            }}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeTab === 'wallet' && (
          <LoyaltyWallet
            cards={loyaltyCards}
            currentStore={currentStore}
            onAddCard={handleAddLoyaltyCard}
          />
        )}

        {activeTab === 'savings' && (
          <SavingsTracker
            history={savingsHistory}
            cartItems={cartItems}
            currentStore={currentStore}
            onCheckoutCart={handleCheckoutCart}
          />
        )}

        {activeTab === 'alerts' && (
          <CustomAlerts
            alerts={trackedAlerts}
            onAddAlert={handleAddAlert}
            onDeleteAlert={handleDeleteAlert}
            onToggleAlert={handleToggleAlert}
          />
        )}

      </main>

      {/* Modals & Drawers */}
      <ShoppingListModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        currentStore={currentStore}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onCheckout={handleCheckoutCart}
      />

      <BusinessModelModal
        isOpen={isBusinessModelOpen}
        onClose={() => setIsBusinessModelOpen(false)}
      />

      <StoreSwitcherModal
        isOpen={isStoreSwitcherOpen}
        onClose={() => setIsStoreSwitcherOpen(false)}
        stores={stores}
        currentStore={currentStore}
        onSelectStore={handleSelectStore}
      />

      <InternationalHubModal
        isOpen={isInternationalModalOpen}
        onClose={() => setIsInternationalModalOpen(false)}
        activeCountry={activeCountry}
        onSelectCountry={handleSelectCountry}
      />

      <BrandNamingModal
        isOpen={isBrandNamingOpen}
        onClose={() => setIsBrandNamingOpen(false)}
        currentBrandName={brandName}
        onSelectBrandName={handleSelectBrandName}
      />

      <MediaKitModal
        isOpen={isMediaKitOpen}
        onClose={() => setIsMediaKitOpen(false)}
        brandName={brandName}
      />

      {/* Clean Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white text-slate-600 text-xs py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
              {brandName.slice(0, 2).toUpperCase()}
            </div>
            <span className="font-bold text-slate-800">
              {brandName}
            </span>
            <span>· The Shazam of in-store savings</span>
          </div>

          <div className="flex items-center gap-6 text-slate-500">
            <button
              onClick={() => setIsBusinessModelOpen(true)}
              className="hover:text-blue-600 transition-colors cursor-pointer"
            >
              Modèle économique & Enseignes partenaires
            </button>
            <span>·</span>
            <span>France & International</span>
            <span>·</span>
            <span className="text-emerald-700 font-semibold">100% Gratuit pour les consommateurs</span>
          </div>
        </div>
      </footer>

      <OfflineIndicator />

    </div>
  );
}
