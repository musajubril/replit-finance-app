import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { formatCurrency, TRANSACTION_CATEGORIES } from "@/lib/constants";
import { useLocation } from "wouter";

interface Transaction {
  id: string;
  type: "income" | "expense";
  category: string;
  description: string;
  amount: string;
  date: string;
}

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const [, setLocation] = useLocation();

  const handleViewAll = () => {
    setLocation("/transactions");
  };

  const getTransactionIcon = (category: string, type: "income" | "expense") => {
    const categories = type === "income" ? TRANSACTION_CATEGORIES.INCOME : TRANSACTION_CATEGORIES.EXPENSE;
    return categories[category as keyof typeof categories]?.icon || "circle";
  };

  const getTransactionColor = (category: string, type: "income" | "expense") => {
    const categories = type === "income" ? TRANSACTION_CATEGORIES.INCOME : TRANSACTION_CATEGORIES.EXPENSE;
    return categories[category as keyof typeof categories]?.color || "#6b7280";
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Transactions</CardTitle>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="text-xs">All</Badge>
              <Button variant="ghost" size="sm" className="text-xs px-3 py-1 text-slate-600 hover:bg-slate-50">
                Income
              </Button>
              <Button variant="ghost" size="sm" className="text-xs px-3 py-1 text-slate-600 hover:bg-slate-50">
                Expenses
              </Button>
            </div>
            <Button variant="ghost" onClick={handleViewAll} className="text-primary hover:text-primary-600">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-600">No transactions yet.</p>
              <Button variant="outline" onClick={handleViewAll} className="mt-4">
                Add Your First Transaction
              </Button>
            </div>
          ) : (
            transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: `${getTransactionColor(transaction.category, transaction.type)}15`,
                      color: getTransactionColor(transaction.category, transaction.type)
                    }}
                  >
                    <i className={`fas fa-${getTransactionIcon(transaction.category, transaction.type)}`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900">{transaction.description}</h4>
                    <p className="text-sm text-slate-600">
                      {new Date(transaction.date).toLocaleDateString()} • {transaction.category}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction.type === "income" ? "text-success" : "text-destructive"
                  }`}>
                    {transaction.type === "income" ? "+" : "-"}
                    {formatCurrency(parseFloat(transaction.amount))}
                  </p>
                  <p className="text-xs text-slate-500">
                    {transaction.type === "income" ? "Income" : "Expense"}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
