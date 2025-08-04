import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Settings, Bell, HelpCircle, Shield, Smartphone } from "lucide-react";

export default function Profile() {
  // TODO: Replace with actual user ID from authentication
  const userId = "user-1";

  const { data: user } = useQuery({
    queryKey: ["/api/users", userId],
    queryFn: async () => {
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) return null;
      return response.json();
    }
  });

  const { data: transactions = [] } = useQuery({
    queryKey: ["/api/users", userId, "transactions"],
    queryFn: async () => {
      const response = await fetch(`/api/users/${userId}/transactions`);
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

  const totalIncome = transactions
    .filter((t: any) => t.type === "income")
    .reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0);

  const totalExpenses = transactions
    .filter((t: any) => t.type === "expense")
    .reduce((sum: number, t: any) => sum + parseFloat(t.amount), 0);

  const totalSavingsTarget = savingsGoals
    .reduce((sum: number, goal: any) => sum + parseFloat(goal.targetAmount), 0);

  const menuItems = [
    {
      icon: Bell,
      title: "Notifications",
      description: "Manage your notification preferences",
      badge: "3",
      action: () => console.log("Open notifications")
    },
    {
      icon: Settings,
      title: "Settings",
      description: "App preferences and account settings",
      action: () => console.log("Open settings")
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description: "Manage your data and security settings",
      action: () => console.log("Open privacy settings")
    },
    {
      icon: Smartphone,
      title: "App Preferences",
      description: "Customize your app experience",
      action: () => console.log("Open app preferences")
    },
    {
      icon: HelpCircle,
      title: "Help & Support",
      description: "Get help and contact support",
      action: () => console.log("Open help")
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 md:pb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Profile</h2>

        {/* User Info Card */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="h-10 w-10 text-primary-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-slate-900">
                  {user?.name || "John Adebayo"}
                </h3>
                <p className="text-slate-600 mt-1">
                  Currency: {user?.currency || "NGN"} • Member since {user?.createdAt ? new Date(user.createdAt).getFullYear() : "2025"}
                </p>
                <div className="flex items-center space-x-4 mt-3">
                  <Badge variant="outline" className="text-success border-success">
                    <span className="w-2 h-2 bg-success rounded-full mr-2"></span>
                    Active
                  </Badge>
                  <span className="text-sm text-slate-500">
                    {transactions.length} transactions • {savingsGoals.length} goals
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Income</p>
                  <p className="text-2xl font-bold text-success mt-1">
                    ₦{totalIncome.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-success-50 rounded-xl flex items-center justify-center">
                  <i className="fas fa-arrow-trend-up text-success text-lg"></i>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Expenses</p>
                  <p className="text-2xl font-bold text-destructive mt-1">
                    ₦{totalExpenses.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                  <i className="fas fa-credit-card text-destructive text-lg"></i>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Savings Target</p>
                  <p className="text-2xl font-bold text-primary mt-1">
                    ₦{totalSavingsTarget.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
                  <i className="fas fa-target text-primary text-lg"></i>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Menu Items */}
        <Card>
          <CardHeader>
            <CardTitle>Account & Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={item.action}
                  className="w-full flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-colors text-left"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900">{item.title}</h4>
                      <p className="text-sm text-slate-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.badge && (
                      <Badge variant="secondary" className="text-xs">
                        {item.badge}
                      </Badge>
                    )}
                    <i className="fas fa-chevron-right text-slate-400"></i>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* App Version */}
        <div className="text-center mt-8 text-sm text-slate-500">
          <p>My Financial Goals v1.0.0</p>
          <p className="mt-1">© 2025 All rights reserved</p>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}
