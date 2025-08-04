import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

interface Transaction {
  type: "income" | "expense";
  amount: string;
  date: string;
}

interface IncomeExpenseChartProps {
  transactions: Transaction[];
  currentMonth: string;
}

export default function IncomeExpenseChart({ 
  transactions, 
  currentMonth 
}: IncomeExpenseChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // Destroy existing chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    // Process data for weekly breakdown
    const [year, month] = currentMonth.split('-');
    const daysInMonth = new Date(parseInt(year), parseInt(month), 0).getDate();
    const weeks = [];
    
    // Create weekly buckets
    for (let week = 0; week < 4; week++) {
      const startDay = week * 7 + 1;
      const endDay = Math.min(startDay + 6, daysInMonth);
      weeks.push({
        label: `Week ${week + 1}`,
        income: 0,
        expense: 0
      });
    }

    // Process transactions
    transactions.forEach(transaction => {
      const transactionDate = new Date(transaction.date);
      const day = transactionDate.getDate();
      const weekIndex = Math.min(Math.floor((day - 1) / 7), 3);
      
      const amount = parseFloat(transaction.amount);
      if (transaction.type === "income") {
        weeks[weekIndex].income += amount;
      } else {
        weeks[weekIndex].expense += amount;
      }
    });

    const chartData = {
      labels: weeks.map(w => w.label),
      datasets: [
        {
          label: 'Income',
          data: weeks.map(w => w.income),
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4,
          fill: false
        },
        {
          label: 'Expenses',
          data: weeks.map(w => w.expense),
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          tension: 0.4,
          fill: false
        }
      ]
    };

    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              padding: 20
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return '₦' + (Number(value) / 1000000).toFixed(1) + 'M';
              }
            },
            grid: {
              color: 'rgba(148, 163, 184, 0.1)'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        },
        elements: {
          point: {
            radius: 4,
            hoverRadius: 6
          }
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [transactions, currentMonth]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Income vs Expenses</CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              variant="secondary"
              size="sm"
              className="bg-primary text-primary-foreground text-xs px-3 py-1"
            >
              Monthly
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs px-3 py-1 text-slate-600 hover:bg-slate-50"
            >
              Weekly
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <canvas ref={chartRef} />
        </div>
      </CardContent>
    </Card>
  );
}
