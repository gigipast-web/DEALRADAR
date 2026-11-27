export type StoreCategory = 
  | 'Supermarché'
  | 'Sport'
  | 'Beauté & Santé'
  | 'High-Tech & Culture'
  | 'Bricolage & Maison'
  | 'Mode & Vêtements';

export type PromoType = 
  | 'discount_percent' 
  | 'buy_get_free' 
  | 'loyalty_cashback' 
  | 'coupon' 
  | 'odr' 
  | 'member_only';

export type CountryCode = 'FR' | 'US' | 'UK' | 'ES' | 'DE';

export interface CountryMarket {
  code: CountryCode;
  name: string;
  flag: string;
  currency: string;
  currencyCode: string;
  cityName: string;
  retailHubName: string;
  barcodeStandard: 'EAN-13' | 'UPC-A';
  legalPromoRules: string;
  stores: Store[];
  loyaltyCards: LoyaltyCard[];
}

export interface NearbyComparison {
  storeId: string;
  storeName: string;
  price: number;
  distanceKm: number;
  isCheaper: boolean;
  differenceEuros: number;
}

export interface Promotion {
  id: string;
  title: string;
  brand: string;
  department: string;
  category: StoreCategory;
  promoType: PromoType;
  promoLabel: string;
  discountBadge: string;
  originalPrice: number;
  discountedPrice: number;
  savingsAmount: number;
  barcode: string;
  validUntil: string;
  conditions: string;
  isSponsored?: boolean;
  sponsorTag?: string;
  imageUrl?: string;
  productIcon: string;
  comparisons?: NearbyComparison[];
  isCoupon?: boolean;
  couponActivated?: boolean;
  isODR?: boolean;
  odrRefundDays?: number;
  memberPointsMultiplier?: number;
  currency?: string;
}

export interface Store {
  id: string;
  name: string;
  chain: string;
  category: StoreCategory;
  city: string;
  address: string;
  distanceMeters: number;
  openStatus: string;
  hours: string;
  brandColor: string;
  badgeBg: string;
  badgeText: string;
  activePromosCount: number;
  loyaltyCardName: string;
  coordinates: { lat: number; lng: number };
  currency?: string;
  promotions: Promotion[];
}

export interface LoyaltyCard {
  id: string;
  storeId: string;
  storeName: string;
  programName: string;
  cardNumber: string;
  barcode: string;
  balanceEuros: number;
  points: number;
  tier: string;
  brandColor: string;
  accentColor: string;
  logoInitial: string;
  expiresDate: string;
}

export interface TrackedAlert {
  id: string;
  productName: string;
  category: string;
  minDiscountPercent: number;
  currentDeal?: {
    storeName: string;
    storeId: string;
    discountPercent: number;
    price: number;
    savings: number;
  };
  isActive: boolean;
  createdAt: string;
}

export interface CartItem {
  promotion: Promotion;
  quantity: number;
  storeId: string;
  storeName: string;
}

export interface SavingsRecord {
  id: string;
  date: string;
  storeName: string;
  storeId: string;
  itemsCount: number;
  totalSaved: number;
  totalSpent: number;
}
