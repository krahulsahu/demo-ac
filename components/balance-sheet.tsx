"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Loader2 } from "lucide-react"
import { useAccounts } from "@/hooks/use-accounts"

export default function BalanceSheet() {
  const { accounts, loading, error } = useAccounts()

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
        <span className="text-muted-foreground">Loading balance sheet...</span>
      </Card>
    )
  }

  // Organize accounts by group
  const currentAssets = accounts.filter((a) => a.group === "Assets")
  const liabilities = accounts.filter((a) => a.group === "Liabilities")
  const equity = accounts.filter((a) => a.group === "Equity")

  const totalCurrentAssets = currentAssets.reduce((sum, a) => sum + a.openingBalance, 0)
  const totalLiabilities = liabilities.reduce((sum, a) => sum + a.openingBalance, 0)
  const totalEquity = equity.reduce((sum, a) => sum + a.openingBalance, 0)

  const totalAssets = totalCurrentAssets
  const totalLiabilitiesEquity = totalLiabilities + totalEquity
  const isBalanced = Math.abs(totalAssets - totalLiabilitiesEquity) < 0.01

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Balance Sheet</h3>
          <p className="text-sm text-muted-foreground">As on {new Date().toLocaleDateString("en-IN")}</p>
        </div>
        <Button className="gap-2">
          <Download size={18} />
          Export PDF
        </Button>
      </div>

      {/* Verification Alert */}
      {isBalanced && (
        <Card className="bg-green-900/20 border border-green-800 p-4">
          <p className="text-green-300 text-sm font-medium">
            ✓ Balance Sheet is balanced: Assets = Liabilities + Equity (₹
            {totalAssets.toLocaleString("en-IN", { minimumFractionDigits: 2 })})
          </p>
        </Card>
      )}

      {!isBalanced && (
        <Card className="bg-yellow-900/20 border border-yellow-800 p-4">
          <p className="text-yellow-300 text-sm font-medium">
            ⚠ Balance Sheet is NOT balanced. Assets: ₹
            {totalAssets.toLocaleString("en-IN", { minimumFractionDigits: 2 })}, Liabilities + Equity: ₹
            {totalLiabilitiesEquity.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
        </Card>
      )}

      {/* Balance Sheet Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Assets */}
        <Card className="bg-card border-border p-6">
          <h4 className="text-foreground font-bold mb-4">ASSETS</h4>
          <div className="space-y-2 mb-6">
            {currentAssets.length > 0 ? (
              currentAssets.map((asset) => (
                <div key={asset._id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{asset.name}</span>
                  <span className="text-foreground font-medium">
                    ₹{asset.openingBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-sm text-muted-foreground">No assets recorded</div>
            )}
          </div>
          <div className="bg-sidebar p-3 rounded-lg">
            <div className="flex justify-between">
              <span className="text-foreground font-bold">Total Assets</span>
              <span className="text-green-400 font-bold">
                ₹{totalAssets.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </Card>

        {/* Liabilities & Equity */}
        <Card className="bg-card border-border p-6">
          <h4 className="text-foreground font-bold mb-4">LIABILITIES & EQUITY</h4>

          {/* Liabilities */}
          {liabilities.length > 0 && (
            <div className="mb-6">
              <h5 className="text-muted-foreground font-semibold text-sm mb-2">Liabilities</h5>
              <div className="space-y-2 ml-4 mb-3">
                {liabilities.map((liability) => (
                  <div key={liability._id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{liability.name}</span>
                    <span className="text-foreground font-medium">
                      ₹{liability.openingBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm font-semibold ml-4 pb-3 border-b border-border">
                <span className="text-foreground">Total Liabilities</span>
                <span className="text-red-400">
                  ₹{totalLiabilities.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          )}

          {/* Equity */}
          {equity.length > 0 && (
            <div className="mb-6">
              <h5 className="text-muted-foreground font-semibold text-sm mb-2">Equity</h5>
              <div className="space-y-2 ml-4 mb-3">
                {equity.map((eq) => (
                  <div key={eq._id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{eq.name}</span>
                    <span className="text-foreground font-medium">
                      ₹{eq.openingBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm font-semibold ml-4 pb-3 border-b border-border">
                <span className="text-foreground">Total Equity</span>
                <span className="text-blue-400">
                  ₹{totalEquity.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          )}

          <div className="bg-sidebar p-3 rounded-lg">
            <div className="flex justify-between">
              <span className="text-foreground font-bold">Total Liabilities & Equity</span>
              <span className="text-accent font-bold">
                ₹{totalLiabilitiesEquity.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
