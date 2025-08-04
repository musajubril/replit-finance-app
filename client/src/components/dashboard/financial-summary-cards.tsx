import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, CreditCard, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/constants";

interface Transaction {
  type: "income" | "expense";
  amount: string;
}

interface FinancialSummaryCardsProps {
  transactions: Transaction[];
}

export default function FinancialSummaryCards({ transactions }: FinancialSummaryCardsProps) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const availableBalance = totalIncome - totalExpenses;
  const expensePercentage = totalIncome > 0 ? Math.round((totalExpenses / totalIncome) * 100) : 0;
  const remainingPercentage = 100 - expensePercentage;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Income</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {formatCurrency(totalIncome)}
              </p>
              <p className="text-sm text-success mt-1">
                <i className="fas fa-arrow-up mr-1" />
                Monthly earnings
              </p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
              <TrendingUp className="text-success h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Expenses</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {formatCurrency(totalExpenses)}
              </p>
              <p className="text-sm text-slate-500 mt-1">
                {expensePercentage}% of income
              </p>
            </div>
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
              <CreditCard className="text-slate-600 h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Available Balance</p>
              <p className="text-2xl font-bold text-primary mt-1">
                {formatCurrency(availableBalance)}
              </p>
              <p className="text-sm text-primary mt-1">
                <Wallet className="inline h-4 w-4 mr-1" />
                {remainingPercentage}% remaining
              </p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Wallet className="text-primary h-6 w-6" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
