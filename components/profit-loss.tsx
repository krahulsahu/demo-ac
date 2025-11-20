"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Loader2 } from "lucide-react"
import { useProfitLoss } from "@/hooks/use-reports"

export default function ProfitLoss() {
  const { data, loading, error } = useProfitLoss()

  if (error) {
    return (
      <Card className="bg-red-500/10 border-red-500/20 p-6">
        <p className="text-red-500">Error: {error}</p>
      </Card>
    )
  }

  if (loading) {
    return (
      <Card className="bg-card border-border p-8 flex items-center justify-center gap-2">
        <Loader2 className="animate-spin" size={18} />
        <span className="text-muted-foreground">Loading P&L statement...</span>
      </Card>
    )
  }

  if (!data) {
    return (
      <Card className="bg-card border-border p-6">
        <p className="text-muted-foreground">No data available</p>
      </Card>
    )
  }

  const profitMargin = data.totalIncome > 0 ? ((data.netProfit / data.totalIncome) * 100).toFixed(2) : "0.00"

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Profit & Loss Statement</h3>
          <p className="text-sm text-muted-foreground">For the period: {new Date().toLocaleDateString("en-IN")}</p>
        </div>
        <Button className="gap-2">
          <Download size={18} />
          Export PDF
        </Button>
      </div>

      {/* P&L Statement */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="p-6 space-y-6">
          {/* Income Section */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">Revenue</h4>
            <div className="space-y-2 mb-4">
              {data.income.length > 0 ? (
                data.income.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="text-foreground font-medium">
                      ₹{item.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-sm text-muted-foreground">No income recorded</div>
              )}
            </div>
            <div className="flex justify-between items-center text-sm border-t border-border pt-2 font-semibold">
              <span className="text-foreground">Total Revenue</span>
              <span className="text-green-400">
                ₹{data.totalIncome.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Expenses Section */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">Expenses</h4>
            <div className="space-y-2 mb-4">
              {data.expenses.length > 0 ? (
                data.expenses.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="text-foreground font-medium">
                      ₹{item.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-sm text-muted-foreground">No expenses recorded</div>
              )}
            </div>
            <div className="flex justify-between items-center text-sm border-t border-border pt-2 font-semibold">
              <span className="text-foreground">Total Expenses</span>
              <span className="text-red-400">
                ₹{data.totalExpense.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Net Profit */}
          <div className="bg-sidebar p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-foreground font-bold text-lg">Net Profit / Loss</span>
              <span className={`text-2xl font-bold ${data.netProfit >= 0 ? "text-green-400" : "text-red-400"}`}>
                ₹{Math.abs(data.netProfit).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Profitability Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-sidebar p-4 rounded-lg">
              <p className="text-xs text-muted-foreground">Expense Ratio</p>
              <p className="text-xl font-bold text-accent mt-1">
                {data.totalIncome > 0 ? ((data.totalExpense / data.totalIncome) * 100).toFixed(2) : "0.00"}%
              </p>
            </div>
            <div className="bg-sidebar p-4 rounded-lg">
              <p className="text-xs text-muted-foreground">Net Profit Margin</p>
              <p className={`text-xl font-bold mt-1 ${data.netProfit >= 0 ? "text-green-400" : "text-red-400"}`}>
                {profitMargin}%
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
