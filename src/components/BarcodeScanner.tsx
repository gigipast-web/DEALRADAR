import React, { useState, useRef, useEffect } from 'react';
import { Store, Promotion } from '../types';
import { 
  Camera, 
  CameraOff, 
  Barcode, 
  Sparkles, 
  CheckCircle2, 
  ArrowLeftRight, 
  Plus, 
  HelpCircle,
  Zap,
  ShoppingBag,
  Volume2
} from 'lucide-react';
import { SvgBarcode, triggerHaptic } from '../utils/barcodeGenerator';

interface BarcodeScannerProps {
  currentStore: Store;
  allStores: Store[];
  onAddToCart: (promotion: Promotion) => void;
  preselectedBarcode?: string;
}

export const BarcodeScanner: React.FC<BarcodeScannerProps> = ({
  currentStore,
  allStores,
  onAddToCart,
  preselectedBarcode,
}) => {
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scannedBarcode, setScannedBarcode] = useState<string>(preselectedBarcode || '8711000357821');
  const [manualInput, setManualInput] = useState('');
  const [justScanned, setJustScanned] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Ready-to-scan demo products representing authentic barcode samples
  const demoItems = [
    { name: "Café L'Or Espresso 200g", barcode: '8711000357821', icon: '☕', brand: "L'Or" },
    { name: "Nutella 1kg", barcode: '3017620422003', icon: '🍫', brand: 'Nutella' },
    { name: "Lessive Ariel Pods x40", barcode: '8001090123456', icon: '🧺', brand: 'Ariel' },
    { name: "Coca-Cola Pack 6x1.5L", barcode: '5449000000996', icon: '🥤', brand: 'Coca-Cola' },
    { name: "Yaourts Activia Danone x16", barcode: '3033490001234', icon: '🥛', brand: 'Danone' },
    { name: "Chaussures Kiprun KD500", barcode: '3583787123981', icon: '👟', brand: 'Kiprun Decathlon' },
    { name: "Casque Sony WH-1000XM5", barcode: '4548736132566', icon: '🎧', brand: 'Sony Fnac' },
  ];

  // Find promotion for scanned barcode in all stores
  const foundInCurrentStore = currentStore.promotions.find(p => p.barcode === scannedBarcode);

  // Check other stores for comparison
  const otherStoreDeals = allStores
    .filter(s => s.id !== currentStore.id)
    .map(s => {
      const match = s.promotions.find(p => p.barcode === scannedBarcode);
      return {
        store: s,
        promo: match,
      };
    })
    .filter(item => item.promo !== undefined);

  useEffect(() => {
    if (preselectedBarcode) {
      handleTriggerScan(preselectedBarcode);
    }
  }, [preselectedBarcode]);

  const playScanBeep = () => {
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1760, ctx.currentTime); // High pitch retail scanner beep
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch {
      // AudioContext unavailable
    }
  };

  const handleTriggerScan = (code: string) => {
    setScannedBarcode(code);
    playScanBeep();
    triggerHaptic([30, 60]);
    setJustScanned(true);
    setTimeout(() => setJustScanned(false), 2000);
  };

  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraActive(true);
    } catch (err) {
      setCameraError("Impossible d'accéder à la caméra (vérifiez les autorisations de votre navigateur). Vous pouvez tester le scan en 1 clic ci-dessous.");
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="space-y-6">
      
      {/* Intro Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                Scan en rayon
              </span>
              <span className="text-xs text-slate-500">
                Reconnaissance instantanée des prix et promotions
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Scanner un code-barres produit
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Vous hésitez devant un rayon ? Scannez le code-barres de l'article avec votre caméra pour révéler les remises cachées,
              les bons fidélité et savoir s'il est moins cher dans un magasin voisin.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {cameraActive ? (
              <button
                onClick={stopCamera}
                className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <CameraOff className="w-4 h-4" />
                <span>Arrêter la caméra</span>
              </button>
            ) : (
              <button
                onClick={startCamera}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors shadow-xs cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span>Activer ma caméra</span>
              </button>
            )}
          </div>
        </div>

        {cameraError && (
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
            {cameraError}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Camera Viewfinder & Fast barcode test buttons */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Viewfinder Card */}
          <div className="bg-slate-950 rounded-3xl p-5 border border-slate-800 relative overflow-hidden shadow-xl text-white">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Barcode className="w-4 h-4 text-blue-400" />
                <span>Viseur optique</span>
              </span>
              <span className="text-[11px] text-emerald-400">
                {cameraActive ? 'Caméra active' : 'Mode simulateur'}
              </span>
            </div>

            {/* Viewfinder Box */}
            <div className="relative aspect-video sm:aspect-square bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center">
              {cameraActive ? (
                <video
                  ref={videoRef}
                  playsInline
                  autoPlay
                  muted
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-6 space-y-2">
                  <div className="w-16 h-16 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center mx-auto border border-blue-500/30">
                    <Barcode className="w-8 h-8" />
                  </div>
                  <div className="text-sm font-bold text-white">Prêt à scanner</div>
                  <div className="text-xs text-slate-400 max-w-xs">
                    Pointez le code-barres ou cliquez sur un exemple ci-dessous pour tester immédiatement.
                  </div>
                </div>
              )}

              {/* Red laser scanning line animation */}
              <div 
                className="absolute inset-x-4 h-0.5 bg-red-500 shadow-[0_0_12px_rgba(239,68,68,1)] pointer-events-none"
                style={{
                  top: '50%',
                  animation: 'pulse 1.5s ease-in-out infinite'
                }}
              ></div>

              {/* Viewfinder corner brackets */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-blue-400 rounded-tl pointer-events-none"></div>
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-blue-400 rounded-tr pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-blue-400 rounded-bl pointer-events-none"></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-blue-400 rounded-br pointer-events-none"></div>
            </div>

            {/* Manual entry row */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex gap-2">
              <input
                type="text"
                placeholder="Ou tapez un code-barres EAN (ex: 3017620422003)"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={() => {
                  if (manualInput.trim()) {
                    handleTriggerScan(manualInput.trim());
                  }
                }}
                className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Tester
              </button>
            </div>
          </div>

          {/* Rapid Test Buttons: Instant one-click simulated scans */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs">
            <div className="text-xs font-bold text-slate-800 mb-2 flex items-center justify-between">
              <span>Articles populaires à tester en 1 clic :</span>
              <span className="text-slate-400 font-normal text-[11px]">(Simule le passage en rayon)</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {demoItems.map((item) => (
                <button
                  key={item.barcode}
                  onClick={() => handleTriggerScan(item.barcode)}
                  className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                    scannedBarcode === item.barcode
                      ? 'bg-blue-50 border-blue-400 text-blue-900 font-bold shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  <span className="text-xl shrink-0">{item.icon}</span>
                  <div className="truncate">
                    <div className="text-xs truncate font-semibold">{item.name}</div>
                    <div className="text-[10px] text-slate-500 font-mono">{item.barcode}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Scan Result & Price Comparator */}
        <div className="lg:col-span-7 space-y-4">
          
          {foundInCurrentStore ? (
            <div className={`bg-white border rounded-3xl p-6 sm:p-7 shadow-xs transition-all ${
              justScanned ? 'ring-4 ring-emerald-500/30 border-emerald-400' : 'border-slate-200'
            }`}>
              
              {/* Scan status indicator */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Produit identifié avec succès
                    </div>
                    <div className="text-xs text-slate-500">
                      Code EAN : <span className="font-mono font-bold text-slate-700">{foundInCurrentStore.barcode}</span>
                    </div>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-red-600 text-white font-black text-sm tracking-tight shadow-xs">
                  {foundInCurrentStore.discountBadge}
                </span>
              </div>

              {/* Product Card */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 mb-5">
                <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-3xl shrink-0 shadow-inner">
                  {foundInCurrentStore.productIcon}
                </div>
                <div className="flex-1">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {foundInCurrentStore.brand} · {foundInCurrentStore.department}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                    {foundInCurrentStore.title}
                  </h3>
                  <div className="text-xs text-slate-600 mt-1">
                    {foundInCurrentStore.conditions}
                  </div>
                </div>
              </div>

              {/* Price comparison inside current store vs normal */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
                <div className="p-3 bg-slate-100 rounded-xl">
                  <div className="text-[11px] text-slate-500">Prix public habituel</div>
                  <div className="text-base font-bold text-slate-700 line-through">
                    {foundInCurrentStore.originalPrice.toFixed(2)} €
                  </div>
                </div>

                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl">
                  <div className="text-[11px] text-blue-700 font-semibold">
                    Prix chez {currentStore.name}
                  </div>
                  <div className="text-xl font-black text-blue-900">
                    {foundInCurrentStore.discountedPrice.toFixed(2)} €
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl col-span-2 sm:col-span-1">
                  <div className="text-[11px] text-emerald-700 font-semibold">
                    Votre économie
                  </div>
                  <div className="text-xl font-black text-emerald-800">
                    -{foundInCurrentStore.savingsAmount.toFixed(2)} €
                  </div>
                </div>
              </div>

              {/* Action button */}
              <button
                onClick={() => onAddToCart(foundInCurrentStore)}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer mb-6"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter à ma liste de courses</span>
              </button>

              {/* Feature #3: Instant Competitor Price Comparator */}
              <div className="pt-5 border-t border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5">
                    <ArrowLeftRight className="w-4 h-4 text-blue-600" />
                    <h4 className="text-sm font-bold text-slate-900">
                      Comparateur de prix géolocalisé
                    </h4>
                  </div>
                  <span className="text-xs text-slate-500">
                    Rayon de 3 km autour de vous
                  </span>
                </div>

                <div className="space-y-2">
                  {/* Current store row */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50/80 border border-blue-200 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                      <span className="font-bold text-blue-950">{currentStore.name} (ici)</span>
                    </div>
                    <div className="font-black text-blue-950 text-sm">
                      {foundInCurrentStore.discountedPrice.toFixed(2)} €
                    </div>
                  </div>

                  {/* Competitor stores rows */}
                  {foundInCurrentStore.comparisons && foundInCurrentStore.comparisons.length > 0 ? (
                    foundInCurrentStore.comparisons.map((comp) => (
                      <div
                        key={comp.storeId}
                        className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                      >
                        <div>
                          <div className="font-semibold text-slate-800">{comp.storeName}</div>
                          <div className="text-[11px] text-slate-500">Distance : {comp.distanceKm} km</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-slate-900 text-sm">
                            {comp.price.toFixed(2)} €
                          </div>
                          {comp.isCheaper ? (
                            <div className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded mt-0.5">
                              Moins cher de {Math.abs(comp.differenceEuros).toFixed(2)} €
                            </div>
                          ) : (
                            <div className="text-[10px] text-slate-500 mt-0.5">
                              Plus cher de {comp.differenceEuros.toFixed(2)} €
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-500 text-center">
                      Ce produit bénéficie de la meilleure offre du secteur actuellement.
                    </div>
                  )}
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <Barcode className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Code-barres {scannedBarcode}
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Aucune réduction spécifique n'a été détectée chez {currentStore.name} pour cet article aujourd'hui.
                Sélectionnez un des articles du catalogue ou vérifiez la saisie.
              </p>
              <button
                onClick={() => handleTriggerScan('8711000357821')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Tester avec le Café L'Or (-30%)
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
