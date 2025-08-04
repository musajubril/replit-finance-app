import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Minus, Target, ChevronRight } from "lucide-react";

interface QuickActionsProps {
  onAddIncome: () => void;
  onAddExpense: () => void;
  onUpdateGoals: () => void;
}

export default function QuickActions({
  onAddIncome,
  onAddExpense,
  onUpdateGoals
}: QuickActionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <button
            onClick={onAddIncome}
            className="w-full flex items-center justify-between p-4 border-2 border-dashed border-slate-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-colors group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center group-hover:bg-success/20 transition-colors">
                <Plus className="text-success h-5 w-5" />
              </div>
              <span className="font-medium text-slate-700">Add Income</span>
            </div>
            <ChevronRight className="text-slate-400 group-hover:text-primary h-4 w-4 transition-colors" />
          </button>

          <button
            onClick={onAddExpense}
            className="w-full flex items-center justify-between p-4 border-2 border-dashed border-slate-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-colors group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
                <Minus className="text-red-600 h-5 w-5" />
              </div>
              <span className="font-medium text-slate-700">Add Expense</span>
            </div>
            <ChevronRight className="text-slate-400 group-hover:text-primary h-4 w-4 transition-colors" />
          </button>

          <button
            onClick={onUpdateGoals}
            className="w-full flex items-center justify-between p-4 border-2 border-dashed border-slate-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-colors group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-warning/10 rounded-xl flex items-center justify-center group-hover:bg-warning/20 transition-colors">
                <Target className="text-warning h-5 w-5" />
              </div>
              <span className="font-medium text-slate-700">Update Goals</span>
            </div>
            <ChevronRight className="text-slate-400 group-hover:text-primary h-4 w-4 transition-colors" />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
