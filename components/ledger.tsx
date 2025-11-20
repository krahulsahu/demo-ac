"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, ChevronDown, Loader2 } from "lucide-react"
import { useAccounts } from "@/hooks/use-accounts"
import { useTransactions } from "@/hooks/use-transactions"

export default function Ledger() {
  const [expandedLedger, setExpandedLedger] = useState<string | null>(null)

  const { accounts, loading: accountsLoading } = useAccounts()
  const { transactions, loading: transactionsLoading } = useTransactions()

  const loading = accountsLoading || transactionsLoading

  const toggleLedger = (code: string) => {
    setExpandedLedger(expandedLedger === code ? null : code)
  }

  if (loading) {
    return (
      <Card className="bg-card border-border p-8 flex items-center justify-center gap-2">
        <Loader2 className="animate-spin" size={18} />
        <span className="text-muted-foreground">Loading ledgers...</span>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Account Ledgers</h3>
          <p className="text-sm text-muted-foreground">View detailed ledger for each account</p>
        </div>
        <Button className="gap-2">
          <Download size={18} />
          Export
        </Button>
      </div>

      {/* Ledger Accounts */}
      <div className="space-y-4">
        {accounts.length > 0 ? (
          accounts.map((account) => {
            const isExpanded = expandedLedger === account._id

            // Calculate total debits/credits for this account from transactions
            const accountTransactions = transactions.filter(
              (t) => t.party === account.name || t.description.includes(account.name),
            )

            const totalDebit = accountTransactions
              .filter((t) => t.type === "Sales" || t.type === "Receipt")
              .reduce((sum, t) => sum + t.amount, 0)

            const totalCredit = accountTransactions
              .filter((t) => t.type === "Purchase" || t.type === "Expense")
              .reduce((sum, t) => sum + t.amount, 0)

            const balance = account.openingBalance + totalDebit - totalCredit

            return (
              <Card key={account._id} className="bg-card border-border">
                {/* Ledger Header */}
                <button
                  onClick={() => toggleLedger(account._id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-sidebar transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <ChevronDown
                      size={20}
                      className={`text-muted-foreground transition-transform ${isExpanded ? "rotate-180" : ""}`}
                    />
                    <div className="text-left">
                      <p className="font-semibold text-foreground">{account.name}</p>
                      <p className="text-xs text-muted-foreground">Code: {account.code}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">
                      ₹{Math.abs(balance).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </p>
                    <p className={`text-xs ${balance >= 0 ? "text-green-400" : "text-red-400"}`}>
                      {balance >= 0 ? "Debit" : "Credit"}
                    </p>
                  </div>
                </button>

                {/* Ledger Entries */}
                {isExpanded && (
                  <div className="border-t border-border overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="bg-sidebar">
                            <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                              Reference
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                              Description
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">
                              Debit (₹)
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">
                              Credit (₹)
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">
                              Balance (₹)
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          <tr className="bg-sidebar/50">
                            <td colSpan={5} className="px-6 py-2 text-sm text-muted-foreground">
                              Opening Balance
                            </td>
                            <td className="px-6 py-2 text-right text-sm font-medium text-foreground">
                              ₹{account.openingBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                            </td>
                          </tr>
                          {accountTransactions.length > 0 ? (
                            accountTransactions.map((txn, idx) => {
                              const debit = txn.type === "Sales" || txn.type === "Receipt" ? txn.amount : 0
                              const credit = txn.type === "Purchase" || txn.type === "Expense" ? txn.amount : 0
                              const runningBalance =
                                account.openingBalance +
                                accountTransactions
                                  .slice(0, idx + 1)
                                  .reduce(
                                    (sum, t) =>
                                      sum + (t.type === "Sales" || t.type === "Receipt" ? t.amount : -t.amount),
                                    0,
                                  )

                              return (
                                <tr key={txn._id} className="hover:bg-sidebar transition-colors">
                                  <td className="px-6 py-3 text-sm text-foreground">
                                    {new Date(txn.date).toLocaleDateString("en-IN")}
                                  </td>
                                  <td className="px-6 py-3 text-sm font-medium text-foreground">{txn.invoiceNumber}</td>
                                  <td className="px-6 py-3 text-sm text-muted-foreground">{txn.description}</td>
                                  <td className="px-6 py-3 text-sm text-right font-medium">
                                    {debit > 0
                                      ? `₹${debit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                      : "—"}
                                  </td>
                                  <td className="px-6 py-3 text-sm text-right font-medium">
                                    {credit > 0
                                      ? `₹${credit.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`
                                      : "—"}
                                  </td>
                                  <td className="px-6 py-3 text-sm text-right font-semibold text-accent">
                                    ₹{runningBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                  </td>
                                </tr>
                              )
                            })
                          ) : (
                            <tr>
                              <td colSpan={6} className="px-6 py-4 text-center text-sm text-muted-foreground">
                                No transactions recorded
                              </td>
                            </tr>
                          )}
                          <tr className="bg-sidebar font-semibold border-t-2 border-border">
                            <td colSpan={5} className="px-6 py-3 text-foreground">
                              Total
                            </td>
                            <td className="px-6 py-3 text-right text-accent">
                              ₹{balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </Card>
            )
          })
        ) : (
          <Card className="bg-card border-border p-8 text-center">
            <p className="text-muted-foreground">No accounts found. Create accounts first to view ledgers.</p>
          </Card>
        )}
      </div>
    </div>
  )
}
