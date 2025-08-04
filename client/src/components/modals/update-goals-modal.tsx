import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { formatCurrency } from "@/lib/constants";
import { apiRequest } from "@/lib/queryClient";

interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: string;
  currentAmount: string;
  color: string;
}

interface UpdateGoalsModalProps {
  isOpen: boolean;
  onClose: () => void;
  goals: SavingsGoal[];
  userId: string;
}

export default function UpdateGoalsModal({
  isOpen,
  onClose,
  goals,
  userId
}: UpdateGoalsModalProps) {
  const [goalUpdates, setGoalUpdates] = useState<Record<string, { currentAmount: string }>>({});

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateGoalMutation = useMutation({
    mutationFn: async ({ goalId, updates }: { goalId: string; updates: any }) => {
      return apiRequest("PATCH", `/api/savings-goals/${goalId}`, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["/api/users", userId, "savings-goals"]
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const updates = Object.entries(goalUpdates).map(([goalId, data]) => 
        updateGoalMutation.mutateAsync({ goalId, updates: data })
      );
      
      await Promise.all(updates);
      
      toast({
        title: "Success",
        description: "Savings goals updated successfully",
      });
      
      handleClose();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update goals. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleGoalUpdate = (goalId: string, field: string, value: string) => {
    setGoalUpdates(prev => ({
      ...prev,
      [goalId]: {
        ...prev[goalId],
        [field]: value
      }
    }));
  };

  const handleClose = () => {
    setGoalUpdates({});
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Update Savings Goals</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          {goals.map((goal) => {
            const currentAmount = goalUpdates[goal.id]?.currentAmount ?? goal.currentAmount;
            const progress = parseFloat(goal.targetAmount) > 0 
              ? (parseFloat(currentAmount) / parseFloat(goal.targetAmount)) * 100 
              : 0;

            return (
              <div key={goal.id} className="border border-slate-200 rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: goal.color }}
                    />
                    <h3 className="font-medium text-slate-900">{goal.name}</h3>
                  </div>
                  <span className="text-sm text-slate-600">
                    Target: {formatCurrency(parseFloat(goal.targetAmount))}
                  </span>
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`current-${goal.id}`}>Current Amount (₦)</Label>
                  <Input
                    id={`current-${goal.id}`}
                    type="number"
                    step="0.01"
                    min="0"
                    value={currentAmount}
                    onChange={(e) => handleGoalUpdate(goal.id, 'currentAmount', e.target.value)}
                    placeholder="0.00"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Progress</span>
                    <span className="font-medium">{progress.toFixed(1)}%</span>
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
                    <span>{formatCurrency(parseFloat(currentAmount))} saved</span>
                    <span>
                      {formatCurrency(Math.max(0, parseFloat(goal.targetAmount) - parseFloat(currentAmount)))} remaining
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="flex space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={handleClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={updateGoalMutation.isPending}
              className="flex-1"
            >
              {updateGoalMutation.isPending ? "Updating..." : "Update Goals"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
