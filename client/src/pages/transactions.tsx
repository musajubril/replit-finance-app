import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, TRANSACTION_CATEGORIES } from "@/lib/constants";
import { Plus, Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AddTransactionModal from "@/components/modals/add-transaction-modal";

export default function Transactions() {
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<"income" | "expense">("income");
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">("all");
  const [searchTerm, setSearchTerm] = useState("");

  // TODO: Replace with actual user ID from authentication
  const userId = "user-1";

  const { data: transactions = [] } = useQuery({
    queryKey: ["/api/users", userId, "transactions"],
    queryFn: async () => {
      const response = await fetch(`/api/users/${userId}/transactions`);
      return response.json();
    }
  });

  const filteredTransactions = transactions.filter((transaction: any) => {
    const matchesType = filterType === "all" || transaction.type === filterType;
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getTransactionIcon = (category: string, type: "income" | "expense") => {
    const categories = type === "income" ? TRANSACTION_CATEGORIES.INCOME : TRANSACTION_CATEGORIES.EXPENSE;
    return categories[category as keyof typeof categories]?.icon || "circle";
  };

  const getTransactionColor = (category: string, type: "income" | "expense") => {
    const categories = type === "income" ? TRANSACTION_CATEGORIES.INCOME : TRANSACTION_CATEGORIES.EXPENSE;
    return categories[category as keyof typeof categories]?.color || "#6b7280";
  };

  const handleAddTransaction = (type: "income" | "expense") => {
    setTransactionType(type);
    setIsAddTransactionOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 md:pb-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Transactions</h2>
          <Button onClick={() => handleAddTransaction("income")} className="bg-primary-500 hover:bg-primary-600">
            <Plus className="h-4 w-4 mr-2" />
            Add Transaction
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterType} onValueChange={(value: "all" | "income" | "expense") => setFilterType(value)}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Transactions</SelectItem>
                  <SelectItem value="income">Income Only</SelectItem>
                  <SelectItem value="expense">Expenses Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Button
            variant="outline"
            onClick={() => handleAddTransaction("income")}
            className="h-20 flex flex-col items-center justify-center space-y-2 border-2 border-dashed border-success hover:border-success hover:bg-success/5"
          >
            <Plus className="h-6 w-6 text-success" />
            <span className="font-medium">Add Income</span>
          </Button>
          <Button
            variant="outline"
            onClick={() => handleAddTransaction("expense")}
            className="h-20 flex flex-col items-center justify-center space-y-2 border-2 border-dashed border-destructive hover:border-destructive hover:bg-destructive/5"
          >
            <Plus className="h-6 w-6 text-destructive" />
            <span className="font-medium">Add Expense</span>
          </Button>
        </div>

        {/* Transactions List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Recent Transactions</span>
              <Badge variant="secondary">{filteredTransactions.length} transactions</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredTransactions.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Filter className="h-8 w-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 mb-2">No transactions found</h3>
                  <p className="text-slate-600 mb-4">
                    {searchTerm || filterType !== "all" 
                      ? "Try adjusting your search or filter criteria."
                      : "Start by adding your first transaction."}
                  </p>
                  <Button onClick={() => handleAddTransaction("income")}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Transaction
                  </Button>
                </div>
              ) : (
                filteredTransactions.map((transaction: any) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-colors border border-slate-100"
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
                        <div className="flex items-center space-x-2 mt-1">
                          <p className="text-sm text-slate-600">
                            {new Date(transaction.date).toLocaleDateString()} • {transaction.category}
                          </p>
                          <Badge 
                            variant={transaction.type === "income" ? "default" : "destructive"}
                            className="text-xs"
                          >
                            {transaction.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${
                        transaction.type === "income" ? "text-success" : "text-destructive"
                      }`}>
                        {transaction.type === "income" ? "+" : "-"}
                        {formatCurrency(parseFloat(transaction.amount))}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {transaction.month}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </main>

      <BottomNavigation />

      <AddTransactionModal
        isOpen={isAddTransactionOpen}
        onClose={() => setIsAddTransactionOpen(false)}
        type={transactionType}
        userId={userId}
        currentMonth={new Date().toISOString().slice(0, 7)}
      />
    </div>
  );
}
