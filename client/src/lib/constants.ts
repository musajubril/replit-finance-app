export const TRANSACTION_CATEGORIES = {
  INCOME: {
    "Main Job": { icon: "briefcase", color: "#10b981" },
    "Side Income": { icon: "laptop", color: "#f59e0b" },
    "Freelance": { icon: "code", color: "#8b5cf6" },
    "Investment": { icon: "trending-up", color: "#06b6d4" },
    "Other": { icon: "plus-circle", color: "#6b7280" }
  },
  EXPENSE: {
    "Debt": { icon: "credit-card", color: "#ef4444" },
    "Rent Savings": { icon: "home", color: "#2563eb" },
    "Furnishing": { icon: "sofa", color: "#10b981" },
    "Wedding Fund": { icon: "heart", color: "#ec4899" },
    "Feeding & Bills": { icon: "utensils", color: "#f59e0b" },
    "Family Support": { icon: "users", color: "#8b5cf6" },
    "Fun/Gaming": { icon: "gamepad-2", color: "#06b6d4" },
    "Transportation": { icon: "car", color: "#84cc16" },
    "Healthcare": { icon: "heart-pulse", color: "#f97316" },
    "Education": { icon: "graduation-cap", color: "#3b82f6" },
    "Shopping": { icon: "shopping-bag", color: "#a855f7" },
    "Other": { icon: "more-horizontal", color: "#6b7280" }
  }
};

export const CURRENCIES = [
  { code: "NGN", symbol: "₦", name: "Nigerian Naira" },
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" }
];

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export const formatCurrency = (amount: number, currency: string = "NGN"): string => {
  const currencyInfo = CURRENCIES.find(c => c.code === currency) || CURRENCIES[0];
  return `${currencyInfo.symbol}${Math.abs(amount).toLocaleString()}`;
};

export const formatMonth = (month: string): string => {
  const [year, monthNum] = month.split('-');
  const monthName = MONTHS[parseInt(monthNum) - 1];
  return `${monthName} ${year}`;
};

export const getCurrentMonth = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  return `${year}-${month}`;
};
