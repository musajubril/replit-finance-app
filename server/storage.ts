import { type User, type InsertUser, type SavingsGoal, type InsertSavingsGoal, type Transaction, type InsertTransaction, type MonthlyBudget, type InsertMonthlyBudget } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByName(name: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Savings goals methods
  getSavingsGoalsByUserId(userId: string): Promise<SavingsGoal[]>;
  createSavingsGoal(goal: InsertSavingsGoal): Promise<SavingsGoal>;
  updateSavingsGoal(id: string, updates: Partial<SavingsGoal>): Promise<SavingsGoal | undefined>;
  deleteSavingsGoal(id: string): Promise<boolean>;
  
  // Transaction methods
  getTransactionsByUserId(userId: string): Promise<Transaction[]>;
  getTransactionsByUserIdAndMonth(userId: string, month: string): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  updateTransaction(id: string, updates: Partial<Transaction>): Promise<Transaction | undefined>;
  deleteTransaction(id: string): Promise<boolean>;
  
  // Monthly budget methods
  getMonthlyBudgetByUserIdAndMonth(userId: string, month: string): Promise<MonthlyBudget | undefined>;
  createMonthlyBudget(budget: InsertMonthlyBudget): Promise<MonthlyBudget>;
  updateMonthlyBudget(id: string, updates: Partial<MonthlyBudget>): Promise<MonthlyBudget | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private savingsGoals: Map<string, SavingsGoal>;
  private transactions: Map<string, Transaction>;
  private monthlyBudgets: Map<string, MonthlyBudget>;

  constructor() {
    this.users = new Map();
    this.savingsGoals = new Map();
    this.transactions = new Map();
    this.monthlyBudgets = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByName(name: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.name === name,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  // Savings goals methods
  async getSavingsGoalsByUserId(userId: string): Promise<SavingsGoal[]> {
    return Array.from(this.savingsGoals.values()).filter(
      (goal) => goal.userId === userId && goal.isActive
    );
  }

  async createSavingsGoal(insertGoal: InsertSavingsGoal): Promise<SavingsGoal> {
    const id = randomUUID();
    const goal: SavingsGoal = { 
      ...insertGoal, 
      id,
      createdAt: new Date()
    };
    this.savingsGoals.set(id, goal);
    return goal;
  }

  async updateSavingsGoal(id: string, updates: Partial<SavingsGoal>): Promise<SavingsGoal | undefined> {
    const goal = this.savingsGoals.get(id);
    if (!goal) return undefined;
    
    const updatedGoal = { ...goal, ...updates };
    this.savingsGoals.set(id, updatedGoal);
    return updatedGoal;
  }

  async deleteSavingsGoal(id: string): Promise<boolean> {
    const goal = this.savingsGoals.get(id);
    if (!goal) return false;
    
    const updatedGoal = { ...goal, isActive: false };
    this.savingsGoals.set(id, updatedGoal);
    return true;
  }

  // Transaction methods
  async getTransactionsByUserId(userId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter((transaction) => transaction.userId === userId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  async getTransactionsByUserIdAndMonth(userId: string, month: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter((transaction) => transaction.userId === userId && transaction.month === month)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = { 
      ...insertTransaction, 
      id,
      createdAt: new Date()
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async updateTransaction(id: string, updates: Partial<Transaction>): Promise<Transaction | undefined> {
    const transaction = this.transactions.get(id);
    if (!transaction) return undefined;
    
    const updatedTransaction = { ...transaction, ...updates };
    this.transactions.set(id, updatedTransaction);
    return updatedTransaction;
  }

  async deleteTransaction(id: string): Promise<boolean> {
    return this.transactions.delete(id);
  }

  // Monthly budget methods
  async getMonthlyBudgetByUserIdAndMonth(userId: string, month: string): Promise<MonthlyBudget | undefined> {
    return Array.from(this.monthlyBudgets.values()).find(
      (budget) => budget.userId === userId && budget.month === month
    );
  }

  async createMonthlyBudget(insertBudget: InsertMonthlyBudget): Promise<MonthlyBudget> {
    const id = randomUUID();
    const budget: MonthlyBudget = { 
      ...insertBudget, 
      id,
      createdAt: new Date()
    };
    this.monthlyBudgets.set(id, budget);
    return budget;
  }

  async updateMonthlyBudget(id: string, updates: Partial<MonthlyBudget>): Promise<MonthlyBudget | undefined> {
    const budget = this.monthlyBudgets.get(id);
    if (!budget) return undefined;
    
    const updatedBudget = { ...budget, ...updates };
    this.monthlyBudgets.set(id, updatedBudget);
    return updatedBudget;
  }
}

export const storage = new MemStorage();
