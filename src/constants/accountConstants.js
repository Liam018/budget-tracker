import {
  Wallet,
  Banknote,
  Building2,
  Smartphone,
  CreditCard,
  PiggyBank,
  ShoppingBag,
  TrendingUp,
  Coins,
  Briefcase,
  Landmark,
  Receipt,
  Archive,
  Sparkles,
  Plus,
} from "lucide-react"

import {
  Wallet as MorphWallet,
  Banknote as MorphBanknote,
  Building2 as MorphBuilding2,
  Smartphone as MorphSmartphone,
  CreditCard as MorphCreditCard,
  PiggyBank as MorphPiggyBank,
  ShoppingBag as MorphShoppingBag,
  TrendingUp as MorphTrendingUp,
  Coins as MorphCoins,
  Briefcase as MorphBriefcase,
  Landmark as MorphLandmark,
  Receipt as MorphReceipt,
} from "lucide"

/**
 * Mapping of icon key strings to Lucide React components
 */
export const ICON_MAP = {
  Wallet,
  Banknote,
  Building2,
  Smartphone,
  CreditCard,
  PiggyBank,
  ShoppingBag,
  TrendingUp,
  Coins,
  Briefcase,
  Landmark,
  Receipt,
}

/**
 * Mapping of icon key strings to Lucide definition objects for MorphIcon
 */
export const MORPH_ICON_MAP = {
  Wallet: MorphWallet,
  Banknote: MorphBanknote,
  Building2: MorphBuilding2,
  Smartphone: MorphSmartphone,
  CreditCard: MorphCreditCard,
  PiggyBank: MorphPiggyBank,
  ShoppingBag: MorphShoppingBag,
  TrendingUp: MorphTrendingUp,
  Coins: MorphCoins,
  Briefcase: MorphBriefcase,
  Landmark: MorphLandmark,
  Receipt: MorphReceipt,
}

/**
 * Get Lucide definition object for MorphIcon with fallback to Wallet
 */
export function getMorphAccountIcon(iconName) {
  return MORPH_ICON_MAP[iconName] || MorphWallet
}

/**
 * Get account icon component with fallback to Wallet
 */
export function getAccountIcon(iconName) {
  return ICON_MAP[iconName] || Wallet
}

/**
 * Human-readable display labels for account types
 */
export const TYPE_LABELS = {
  cash: "Cash Account",
  bank: "Bank Account",
  e_wallet: "E-Wallet",
  credit_card: "Credit Card",
  savings: "Savings Jar",
  investment: "Investment",
  other: "Digital Asset",
}

/**
 * Selectable account type options in the modal
 */
export const ACCOUNT_TYPE_OPTIONS = [
  { id: "cash", label: "Cash" },
  { id: "bank", label: "Bank" },
  { id: "e_wallet", label: "E-Wallet" },
  { id: "credit_card", label: "Credit Card" },
  { id: "savings", label: "Savings / Jar" },
]

/**
 * Filter tabs displayed on the Accounts page
 */
export const FILTER_TABS = [
  { id: "all", label: "All", icon: Wallet },
  { id: "cash", label: "Cash", icon: Banknote },
  { id: "bank", label: "Banks", icon: Building2 },
  { id: "e_wallet", label: "E-Wallets", icon: Smartphone },
  { id: "credit_card", label: "Credit Cards", icon: CreditCard },
  { id: "savings", label: "Savings", icon: PiggyBank },
  { id: "archived", label: "Archived", icon: Archive },
]

/**
 * Modal segmented tabs for Philippine Presets vs Custom Details
 */
export const ACCOUNT_MODAL_TABS = [
  { id: "presets", label: "Philippine Presets", icon: Sparkles },
  { id: "custom", label: "Custom Details", icon: Plus },
]

/**
 * Built-in bank & e-wallet logos stored in public/logos/
 */
export const INSTITUTION_LOGO_MAP = {
  gcash: "/logos/gcash.png",
  maya: "/logos/maya.png",
  paymaya: "/logos/maya.png",
  shopeepay: "/logos/shoppee.png",
  shopee: "/logos/shoppee.png",
  grabpay: "/logos/grab.png",
  grab: "/logos/grab.png",
  bdo: "/logos/bdo.png",
  bpi: "/logos/bpi.png",
  unionbank: "/logos/union.png",
  "union bank": "/logos/union.png",
  metrobank: "/logos/metrobank.png",
  gotyme: "/logos/gotyme.png",
  seabank: "/logos/seabank.png",
  "cimb bank": "/logos/cimb.png",
  cimb: "/logos/cimb.png",
  "security bank": "/logos/security.jpg",
  securitybank: "/logos/security.jpg",
  landbank: "/logos/landbank.jpg",
}

/**
 * Resolve a built-in logo path from an account's institution or name.
 */
export function getInstitutionLogo(institution, name) {
  const candidates = [institution, name]
    .filter(Boolean)
    .map((v) => v.toString().trim().toLowerCase())

  for (const val of candidates) {
    if (INSTITUTION_LOGO_MAP[val]) return INSTITUTION_LOGO_MAP[val]
  }

  for (const val of candidates) {
    for (const [key, logo] of Object.entries(INSTITUTION_LOGO_MAP)) {
      if (val.includes(key)) return logo
    }
  }

  return null
}

