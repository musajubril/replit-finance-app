import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { formatCurrency } from "@/lib/constants";
import { useLocation } from "wouter";

interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: string;
  currentAmount: string;
  color: string;
}

interface SavingsGoalsSectionProps {
  goals: SavingsGoal[];
}

export default function SavingsGoalsSection({ goals }: SavingsGoalsSectionProps) {
  const [, setLocation] = useLocation();

  const handleViewAll = () => {
    setLocation("/goals");
  };

  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Savings Goals Progress</CardTitle>
          <Button variant="ghost" onClick={handleViewAll} className="text-primary hover:text-primary-600">
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {goals.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-slate-600">No savings goals set up yet.</p>
            <Button variant="outline" onClick={handleViewAll} className="mt-4">
              Create Your First Goal
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {goals.slice(0, 4).map((goal) => {
              const progress = parseFloat(goal.targetAmount) > 0 
                ? (parseFloat(goal.currentAmount) / parseFloat(goal.targetAmount)) * 100 
                : 0;

              return (
                <div key={goal.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-slate-900">{goal.name}</h4>
                    <span className="text-sm font-medium text-slate-600">
                      {formatCurrency(parseFloat(goal.targetAmount))}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(progress, 100)}%`,
                        backgroundColor: goal.color
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-sm text-slate-600">
                    <span>{formatCurrency(parseFloat(goal.currentAmount))} saved</span>
                    <span>{progress.toFixed(1)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
