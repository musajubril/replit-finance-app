import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/constants";
import { Plus, Target, TrendingUp } from "lucide-react";
import UpdateGoalsModal from "@/components/modals/update-goals-modal";

export default function Goals() {
  const [isUpdateGoalsOpen, setIsUpdateGoalsOpen] = useState(false);

  // TODO: Replace with actual user ID from authentication
  const userId = "user-1";

  const { data: savingsGoals = [] } = useQuery({
    queryKey: ["/api/users", userId, "savings-goals"],
    queryFn: async () => {
      const response = await fetch(`/api/users/${userId}/savings-goals`);
      return response.json();
    }
  });

  const totalTargetAmount = savingsGoals.reduce((sum: number, goal: any) => 
    sum + parseFloat(goal.targetAmount), 0);
  
  const totalCurrentAmount = savingsGoals.reduce((sum: number, goal: any) => 
    sum + parseFloat(goal.currentAmount), 0);
  
  const overallProgress = totalTargetAmount > 0 ? (totalCurrentAmount / totalTargetAmount) * 100 : 0;

  const getProgressColor = (progress: number) => {
    if (progress >= 75) return "text-success";
    if (progress >= 50) return "text-warning";
    if (progress >= 25) return "text-primary";
    return "text-slate-500";
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 md:pb-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Savings Goals</h2>
            <p className="text-slate-600 mt-1">Track your progress toward financial milestones</p>
          </div>
          <Button onClick={() => setIsUpdateGoalsOpen(true)} className="bg-primary-500 hover:bg-primary-600">
            <Plus className="h-4 w-4 mr-2" />
            Update Goals
          </Button>
        </div>

        {/* Overall Progress */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-primary-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Overall Progress</h3>
                  <p className="text-sm text-slate-600">
                    {formatCurrency(totalCurrentAmount)} of {formatCurrency(totalTargetAmount)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-2xl font-bold ${getProgressColor(overallProgress)}`}>
                  {overallProgress.toFixed(1)}%
                </p>
                <p className="text-sm text-slate-600">Complete</p>
              </div>
            </div>
            <Progress value={overallProgress} className="h-3" />
          </CardContent>
        </Card>

        {/* Individual Goals */}
        {savingsGoals.length === 0 ? (
          <Card>
            <CardContent className="p-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-2">No savings goals yet</h3>
                <p className="text-slate-600 mb-4">
                  Start by setting up your financial goals to track your progress.
                </p>
                <Button onClick={() => setIsUpdateGoalsOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Goal
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {savingsGoals.map((goal: any) => {
              const progress = parseFloat(goal.targetAmount) > 0 
                ? (parseFloat(goal.currentAmount) / parseFloat(goal.targetAmount)) * 100 
                : 0;
              
              return (
                <Card key={goal.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg font-semibold text-slate-900">
                        {goal.name}
                      </CardTitle>
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: goal.color }}
                      />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Target Amount</span>
                        <span className="font-medium text-slate-900">
                          {formatCurrency(parseFloat(goal.targetAmount))}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Current Amount</span>
                        <span className="font-medium text-slate-900">
                          {formatCurrency(parseFloat(goal.currentAmount))}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-600">Progress</span>
                          <Badge 
                            variant={progress >= 75 ? "default" : progress >= 25 ? "secondary" : "outline"}
                            className={progress >= 75 ? "bg-success text-white" : ""}
                          >
                            {progress.toFixed(1)}%
                          </Badge>
                        </div>
                        <Progress 
                          value={progress} 
                          className="h-2"
                          style={{ 
                            '--progress-background': goal.color 
                          } as React.CSSProperties}
                        />
                      </div>
                      
                      <div className="pt-2 border-t border-slate-100">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Remaining</span>
                          <span className="font-medium text-slate-900">
                            {formatCurrency(Math.max(0, parseFloat(goal.targetAmount) - parseFloat(goal.currentAmount)))}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>

      <BottomNavigation />

      <UpdateGoalsModal
        isOpen={isUpdateGoalsOpen}
        onClose={() => setIsUpdateGoalsOpen(false)}
        goals={savingsGoals}
        userId={userId}
      />
    </div>
  );
}
