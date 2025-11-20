"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Loader2 } from "lucide-react"
import { useTrialBalance } from "@/hooks/use-reports"

export default function TrialBalance() {
  const { data, loading, error } = useTrialBalance()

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
        <span className="text-muted-foreground">Loading trial balance...</span>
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Trial Balance</h3>
          <p className="text-sm text-muted-foreground">As on {new Date().toLocaleDateString("en-IN")}</p>
        </div>
        <Button className="gap-2">
          <Download size={18} />
          Export PDF
        </Button>
      </div>

      {/* Status Alert */}
      {data.isBalanced && (
        <Card className="bg-green-900/20 border border-green-800 p-4">
          <p className="text-green-300 text-sm font-medium">
            ✓ Accounting equation is balanced. Debit equals Credit: ₹
            {data.totalDebit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
        </Card>
      )}

      {!data.isBalanced && (
        <Card className="bg-red-900/20 border border-red-800 p-4">
          <p className="text-red-300 text-sm font-medium">
            ✗ Accounting equation is NOT balanced. Debit: ₹
            {data.totalDebit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}, Credit: ₹
            {data.totalCredit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
        </Card>
      )}

      {/* Trial Balance Table */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-sidebar">
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Code</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Account Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Group</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">Debit (₹)</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">Credit (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {data.data.length > 0 ? (
                data.data.map((account, idx) => (
                  <tr key={idx} className="hover:bg-sidebar transition-colors">
                    <td className="px-6 py-3 text-sm font-medium text-foreground">{account.code}</td>
                    <td className="px-6 py-3 text-sm text-foreground">{account.name}</td>
                    <td className="px-6 py-3 text-sm">
                      <span className="px-2 py-1 rounded bg-sidebar text-accent text-xs font-medium">
                        {account.group}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-sm text-right text-green-400 font-semibold">
                      {account.debit > 0
                        ? `₹${account.debit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                        : "—"}
                    </td>
                    <td className="px-6 py-3 text-sm text-right text-red-400 font-semibold">
                      {account.credit > 0
                        ? `₹${account.credit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                        : "—"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                    No accounts found
                  </td>
                </tr>
              )}
              <tr className="bg-sidebar border-t-2 border-border font-semibold">
                <td colSpan={3} className="px-6 py-3 text-foreground">
                  Total
                </td>
                <td className="px-6 py-3 text-right text-green-400">
                  ₹{data.totalDebit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </td>
                <td className="px-6 py-3 text-right text-red-400">
                  ₹{data.totalCredit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
