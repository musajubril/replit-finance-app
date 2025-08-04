import { InsertUser, InsertSavingsGoal, InsertTransaction } from "@shared/schema";

export const INITIAL_USER: InsertUser = {
  name: "John Adebayo",
  currency: "NGN"
};

export const INITIAL_SAVINGS_GOALS: Omit<InsertSavingsGoal, 'userId'>[] = [
  {
    name: "Rent Savings",
    targetAmount: "500000",
    currentAmount: "0",
    color: "#2563eb",
    isActive: true
  },
  {
    name: "Wedding Fund", 
    targetAmount: "2000000",
    currentAmount: "0",
    color: "#ec4899",
    isActive: true
  },
  {
    name: "Furnishing",
    targetAmount: "800000",
    currentAmount: "0", 
    color: "#10b981",
    isActive: true
  },
  {
    name: "Emergency Fund",
    targetAmount: "1000000",
    currentAmount: "0",
    color: "#f59e0b",
    isActive: true
  }
];

export const INITIAL_TRANSACTIONS_DATA = [
  {
    month: "2025-08",
    workingDays: 21,
    salaryUSD: 892.5,
    mainJobNGN: 1372335,
    sideIncomeNGN: 75000,
    totalIncomeNGN: 1447335,
    debtNGN: 200000,
    rentSavingsNGN: 200000,
    furnishingNGN: 0,
    weddingFundNGN: 0,
    feedingBillsNGN: 350000,
    familySupportNGN: 200000,
    funGamingNGN: 20000
  },
  {
    month: "2025-09",
    workingDays: 22,
    salaryUSD: 935,
    mainJobNGN: 1437684,
    sideIncomeNGN: 75000,
    totalIncomeNGN: 1512684,
    debtNGN: 200000,
    rentSavingsNGN: 200000,
    furnishingNGN: 0,
    weddingFundNGN: 0,
    feedingBillsNGN: 350000,
    familySupportNGN: 200000,
    funGamingNGN: 20000
  },
  {
    month: "2025-10",
    workingDays: 23,
    salaryUSD: 977.5,
    mainJobNGN: 1503033,
    sideIncomeNGN: 125000,
    totalIncomeNGN: 1628033,
    debtNGN: 0,
    rentSavingsNGN: 400000,
    furnishingNGN: 100000,
    weddingFundNGN: 100000,
    feedingBillsNGN: 350000,
    familySupportNGN: 200000,
    funGamingNGN: 20000
  },
  {
    month: "2025-11",
    workingDays: 20,
    salaryUSD: 850,
    mainJobNGN: 1306986,
    sideIncomeNGN: 125000,
    totalIncomeNGN: 1431986,
    debtNGN: 0,
    rentSavingsNGN: 400000,
    furnishingNGN: 100000,
    weddingFundNGN: 100000,
    feedingBillsNGN: 350000,
    familySupportNGN: 200000,
    funGamingNGN: 20000
  },
  {
    month: "2025-12",
    workingDays: 23,
    salaryUSD: 977.5,
    mainJobNGN: 1503033,
    sideIncomeNGN: 250000,
    totalIncomeNGN: 1753033,
    debtNGN: 0,
    rentSavingsNGN: 0,
    furnishingNGN: 125000,
    weddingFundNGN: 450000,
    feedingBillsNGN: 350000,
    familySupportNGN: 200000,
    funGamingNGN: 20000
  },
  {
    month: "2026-01",
    workingDays: 22,
    salaryUSD: 935,
    mainJobNGN: 1437684,
    sideIncomeNGN: 0,
    totalIncomeNGN: 1437684,
    debtNGN: 0,
    rentSavingsNGN: 0,
    furnishingNGN: 75000,
    weddingFundNGN: 0,
    feedingBillsNGN: 350000,
    familySupportNGN: 200000,
    funGamingNGN: 20000
  }
];

export const generateInitialTransactions = (userId: string): Omit<InsertTransaction, 'userId'>[] => {
  const transactions: Omit<InsertTransaction, 'userId'>[] = [];
  
  INITIAL_TRANSACTIONS_DATA.forEach((monthData) => {
    const monthDate = new Date(`${monthData.month}-01`);
    
    // Add income transactions
    if (monthData.mainJobNGN > 0) {
      transactions.push({
        type: "income",
        category: "Main Job",
        description: "Monthly salary",
        amount: monthData.mainJobNGN.toString(),
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 28),
        month: monthData.month
      });
    }
    
    if (monthData.sideIncomeNGN > 0) {
      transactions.push({
        type: "income", 
        category: "Side Income",
        description: "Freelance work",
        amount: monthData.sideIncomeNGN.toString(),
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 25),
        month: monthData.month
      });
    }
    
    // Add expense transactions
    if (monthData.debtNGN > 0) {
      transactions.push({
        type: "expense",
        category: "Debt",
        description: "Monthly debt payment",
        amount: monthData.debtNGN.toString(),
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 5),
        month: monthData.month
      });
    }
    
    if (monthData.rentSavingsNGN > 0) {
      transactions.push({
        type: "expense",
        category: "Rent Savings",
        description: "Rent savings allocation",
        amount: monthData.rentSavingsNGN.toString(),
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 1),
        month: monthData.month
      });
    }
    
    if (monthData.furnishingNGN > 0) {
      transactions.push({
        type: "expense",
        category: "Furnishing",
        description: "House furnishing fund",
        amount: monthData.furnishingNGN.toString(),
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 10),
        month: monthData.month
      });
    }
    
    if (monthData.weddingFundNGN > 0) {
      transactions.push({
        type: "expense",
        category: "Wedding Fund",
        description: "Wedding savings",
        amount: monthData.weddingFundNGN.toString(),
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 15),
        month: monthData.month
      });
    }
    
    if (monthData.feedingBillsNGN > 0) {
      transactions.push({
        type: "expense",
        category: "Feeding & Bills",
        description: "Food and utility bills",
        amount: monthData.feedingBillsNGN.toString(),
        date: new Date(monthDate.getFullYear(), monthData.getMonth(), 20),
        month: monthData.month
      });
    }
    
    if (monthData.familySupportNGN > 0) {
      transactions.push({
        type: "expense",
        category: "Family Support",
        description: "Family financial support",
        amount: monthData.familySupportNGN.toString(),
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 12),
        month: monthData.month
      });
    }
    
    if (monthData.funGamingNGN > 0) {
      transactions.push({
        type: "expense",
        category: "Fun/Gaming",
        description: "Entertainment and gaming",
        amount: monthData.funGamingNGN.toString(),
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 22),
        month: monthData.month
      });
    }
  });
  
  return transactions;
};
