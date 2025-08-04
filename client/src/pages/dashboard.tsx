import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import FinancialSummaryCards from "@/components/dashboard/financial-summary-cards";
import IncomeExpenseChart from "@/components/dashboard/income-expense-chart";
import QuickActions from "@/components/dashboard/quick-actions";
import SavingsGoalsSection from "@/components/dashboard/savings-goals-section";
import RecentTransactions from "@/components/dashboard/recent-transactions";
import AddTransactionModal from "@/components/modals/add-transaction-modal";
import UpdateGoalsModal from "@/components/modals/update-goals-modal";
import { getCurrentMonth, formatMonth } from "@/lib/constants";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const [currentMonth, setCurrentMonth] = useState(getCurrentMonth());
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false);
  const [isUpdateGoalsOpen, setIsUpdateGoalsOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<"income" | "expense">("income");

  // TODO: Replace with actual user ID from authentication
  const userId = "user-1";

  const { data: transactions = [] } = useQuery({
    queryKey: ["/api/users", userId, "transactions"],
    queryFn: async () => {
      const response = await fetch(`/api/users/${userId}/transactions?month=${currentMonth}`);
      return response.json();
    }
  });

  const { data: savingsGoals = [] } = useQuery({
    queryKey: ["/api/users", userId, "savings-goals"],
    queryFn: async () => {
      const response = await fetch(`/api/users/${userId}/savings-goals`);
      return response.json();
    }
  });

  const navigateMonth = (direction: "prev" | "next") => {
    const [year, month] = currentMonth.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    
    if (direction === "prev") {
      date.setMonth(date.getMonth() - 1);
    } else {
      date.setMonth(date.getMonth() + 1);
    }
    
    const newYear = date.getFullYear();
    const newMonth = (date.getMonth() + 1).toString().padStart(2, '0');
    setCurrentMonth(`${newYear}-${newMonth}`);
  };

  const handleAddIncome = () => {
    setTransactionType("income");
    setIsAddTransactionOpen(true);
  };

  const handleAddExpense = () => {
    setTransactionType("expense");
    setIsAddTransactionOpen(true);
  };

  const handleUpdateGoals = () => {
    setIsUpdateGoalsOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 md:pb-8">
        {/* Month Selector */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Financial Overview</h2>
              <p className="text-slate-600 mt-1">Track your progress for {formatMonth(currentMonth)}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigateMonth("prev")}
                className="text-slate-600 hover:text-slate-900"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 font-medium text-slate-900 min-w-[140px] text-center">
                {formatMonth(currentMonth)}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigateMonth("next")}
                className="text-slate-600 hover:text-slate-900"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <FinancialSummaryCards transactions={transactions} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <IncomeExpenseChart transactions={transactions} currentMonth={currentMonth} />
          <QuickActions
            onAddIncome={handleAddIncome}
            onAddExpense={handleAddExpense}
            onUpdateGoals={handleUpdateGoals}
          />
        </div>

        <SavingsGoalsSection goals={savingsGoals} />
        <RecentTransactions transactions={transactions.slice(0, 5)} />
      </main>

      <BottomNavigation />

      <AddTransactionModal
        isOpen={isAddTransactionOpen}
        onClose={() => setIsAddTransactionOpen(false)}
        type={transactionType}
        userId={userId}
        currentMonth={currentMonth}
      />

      <UpdateGoalsModal
        isOpen={isUpdateGoalsOpen}
        onClose={() => setIsUpdateGoalsOpen(false)}
        goals={savingsGoals}
        userId={userId}
      />
    </div>
  );
}
