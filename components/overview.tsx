"use client"

import { Card } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownLeft, DollarSign, TrendingUp, Loader2 } from "lucide-react"
import { useAccounts } from "@/hooks/use-accounts"
import { useTransactions } from "@/hooks/use-transactions"

export default function Overview() {
  const { accounts, loading: accountsLoading } = useAccounts()
  const { transactions, loading: transactionsLoading } = useTransactions()

  const loading = accountsLoading || transactionsLoading

  // Calculate metrics
  const totalAssets = accounts.filter((a) => a.group === "Assets").reduce((sum, a) => sum + a.openingBalance, 0)

  const totalLiabilities = accounts
    .filter((a) => a.group === "Liabilities")
    .reduce((sum, a) => sum + a.openingBalance, 0)

  const totalIncome = transactions.filter((t) => t.type === "Sales").reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter((t) => t.type === "Expense" || t.type === "Purchase")
    .reduce((sum, t) => sum + t.amount, 0)

  const KPICard = ({ label, value, trend, trendValue, icon: Icon, color }: any) => (
    <Card className="bg-card border-border p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          {loading ? (
            <div className="flex items-center gap-2 mt-2">
              <Loader2 className="animate-spin" size={16} />
            </div>
          ) : (
            <>
              <p className="text-2xl font-bold text-foreground mt-2">
                ₹{value.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
              </p>
              <p
                className={`text-xs mt-2 flex items-center gap-1 ${trend === "up" ? "text-green-500" : "text-red-500"}`}
              >
                {trend === "up" ? <ArrowUpRight size={14} /> : <ArrowDownLeft size={14} />}
                {trendValue}
              </p>
            </>
          )}
        </div>
        <div className={`p-3 bg-sidebar rounded-lg ${color}`}>
          <Icon size={24} />
        </div>
      </div>
    </Card>
  )

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground">Dashboard</h2>
        <p className="text-muted-foreground mt-2">Welcome to AccounTax - Your Financial Command Center</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          label="Total Assets"
          value={totalAssets}
          trend="up"
          trendValue="+12.5% from last month"
          icon={DollarSign}
          color="text-accent"
        />
        <KPICard
          label="Total Liabilities"
          value={totalLiabilities}
          trend="down"
          trendValue="-5.2% from last month"
          icon={TrendingUp}
          color="text-destructive"
        />
        <KPICard
          label="Current Year Income"
          value={totalIncome}
          trend="up"
          trendValue="+28.3% YoY"
          icon={DollarSign}
          color="text-green-500"
        />
        <KPICard
          label="Current Expenses"
          value={totalExpenses}
          trend="up"
          trendValue="+15.7% YoY"
          icon={TrendingUp}
          color="text-accent"
        />
      </div>

      {/* Summary Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Total Accounts:</span>
              <span className="font-semibold text-foreground">{loading ? "-" : accounts.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Active Transactions:</span>
              <span className="font-semibold text-foreground">{loading ? "-" : transactions.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Account Balance:</span>
              <span className="font-semibold text-foreground">
                ₹{(totalAssets - totalLiabilities).toLocaleString("en-IN", { maximumFractionDigits: 0 })}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Financial Year:</span>
              <span className="font-semibold text-foreground">2024-2025</span>
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Account Status</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <span className="text-muted-foreground">Chart of Accounts Setup</span>
              <span className="ml-auto text-green-400">✓</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <span className="text-muted-foreground">Record Transactions</span>
              <span className="ml-auto">{transactions.length > 0 ? "✓" : "Pending"}</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <span className="text-muted-foreground">Generate Reports</span>
              <span className="ml-auto">Ready</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <span className="text-muted-foreground">Year-End Closing</span>
              <span className="ml-auto">Not Started</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
