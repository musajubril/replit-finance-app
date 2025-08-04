import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertSavingsGoalSchema, insertTransactionSchema, insertMonthlyBudgetSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json(user);
    } catch (error) {
      res.status(400).json({ message: "Invalid user data", error });
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Error fetching user", error });
    }
  });

  // Savings goals routes
  app.get("/api/users/:userId/savings-goals", async (req, res) => {
    try {
      const goals = await storage.getSavingsGoalsByUserId(req.params.userId);
      res.json(goals);
    } catch (error) {
      res.status(500).json({ message: "Error fetching savings goals", error });
    }
  });

  app.post("/api/users/:userId/savings-goals", async (req, res) => {
    try {
      const goalData = insertSavingsGoalSchema.parse({
        ...req.body,
        userId: req.params.userId
      });
      const goal = await storage.createSavingsGoal(goalData);
      res.json(goal);
    } catch (error) {
      res.status(400).json({ message: "Invalid savings goal data", error });
    }
  });

  app.patch("/api/savings-goals/:id", async (req, res) => {
    try {
      const goal = await storage.updateSavingsGoal(req.params.id, req.body);
      if (!goal) {
        return res.status(404).json({ message: "Savings goal not found" });
      }
      res.json(goal);
    } catch (error) {
      res.status(500).json({ message: "Error updating savings goal", error });
    }
  });

  app.delete("/api/savings-goals/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSavingsGoal(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Savings goal not found" });
      }
      res.json({ message: "Savings goal deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting savings goal", error });
    }
  });

  // Transaction routes
  app.get("/api/users/:userId/transactions", async (req, res) => {
    try {
      const { month } = req.query;
      let transactions;
      
      if (month && typeof month === 'string') {
        transactions = await storage.getTransactionsByUserIdAndMonth(req.params.userId, month);
      } else {
        transactions = await storage.getTransactionsByUserId(req.params.userId);
      }
      
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ message: "Error fetching transactions", error });
    }
  });

  app.post("/api/users/:userId/transactions", async (req, res) => {
    try {
      const transactionData = insertTransactionSchema.parse({
        ...req.body,
        userId: req.params.userId
      });
      const transaction = await storage.createTransaction(transactionData);
      res.json(transaction);
    } catch (error) {
      res.status(400).json({ message: "Invalid transaction data", error });
    }
  });

  app.patch("/api/transactions/:id", async (req, res) => {
    try {
      const transaction = await storage.updateTransaction(req.params.id, req.body);
      if (!transaction) {
        return res.status(404).json({ message: "Transaction not found" });
      }
      res.json(transaction);
    } catch (error) {
      res.status(500).json({ message: "Error updating transaction", error });
    }
  });

  app.delete("/api/transactions/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTransaction(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Transaction not found" });
      }
      res.json({ message: "Transaction deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting transaction", error });
    }
  });

  // Monthly budget routes
  app.get("/api/users/:userId/monthly-budgets/:month", async (req, res) => {
    try {
      const budget = await storage.getMonthlyBudgetByUserIdAndMonth(req.params.userId, req.params.month);
      if (!budget) {
        return res.status(404).json({ message: "Monthly budget not found" });
      }
      res.json(budget);
    } catch (error) {
      res.status(500).json({ message: "Error fetching monthly budget", error });
    }
  });

  app.post("/api/users/:userId/monthly-budgets", async (req, res) => {
    try {
      const budgetData = insertMonthlyBudgetSchema.parse({
        ...req.body,
        userId: req.params.userId
      });
      const budget = await storage.createMonthlyBudget(budgetData);
      res.json(budget);
    } catch (error) {
      res.status(400).json({ message: "Invalid monthly budget data", error });
    }
  });

  app.patch("/api/monthly-budgets/:id", async (req, res) => {
    try {
      const budget = await storage.updateMonthlyBudget(req.params.id, req.body);
      if (!budget) {
        return res.status(404).json({ message: "Monthly budget not found" });
      }
      res.json(budget);
    } catch (error) {
      res.status(500).json({ message: "Error updating monthly budget", error });
    }
  });

  // Initialize sample data
  app.post("/api/initialize", async (req, res) => {
    try {
      const { userId } = req.body;
      
      if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
      }

      // This endpoint will be used to initialize the app with sample data
      res.json({ message: "Initialization completed successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error during initialization", error });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
