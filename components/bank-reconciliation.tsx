"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Download } from "lucide-react"

export default function BankReconciliation() {
  const [bankTransactions, setBankTransactions] = useState<any[]>([])

  const bankBalance = bankTransactions.reduce((sum, t) => sum + (t.type === "credit" ? t.amount : -t.amount), 0)
  const ledgerBalance = 0
  const difference = bankBalance - ledgerBalance
  const matchedCount = bankTransactions.filter((t) => t.matched).length
  const unmatchedCount = bankTransactions.length - matchedCount

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Bank Reconciliation</h2>
          <p className="text-muted-foreground mt-2">Match bank statement with ledger entries</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Upload size={18} />
            Import CSV
          </Button>
          <Button className="gap-2">
            <Download size={18} />
            Export
          </Button>
        </div>
      </div>

      {/* Reconciliation Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Bank Balance</p>
          <p className="text-2xl font-bold text-green-400 mt-1">
            ₹{bankBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Ledger Balance</p>
          <p className="text-2xl font-bold text-blue-400 mt-1">
            ₹{ledgerBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
        </Card>
        <Card className={`border-border p-4 ${difference === 0 ? "bg-card" : "bg-red-900/20 border-red-800"}`}>
          <p className="text-xs text-muted-foreground">Difference</p>
          <p className={`text-2xl font-bold mt-1 ${difference === 0 ? "text-green-400" : "text-red-400"}`}>
            ₹{Math.abs(difference).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
        </Card>
      </div>

      {/* Empty State */}
      <Card className="bg-card border-border p-12 text-center">
        <Upload size={48} className="mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">Import Bank Statement</h3>
        <p className="text-muted-foreground mb-6">Upload a CSV file to reconcile bank transactions with your ledger</p>
        <Button className="gap-2">
          <Upload size={18} />
          Choose CSV File
        </Button>
      </Card>
    </div>
  )
}
