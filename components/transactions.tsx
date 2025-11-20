"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Filter, Loader2 } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import SalesInvoiceForm from "./sales-invoice-form"
import PurchaseBillForm from "./purchase-bill-form"
import ExpenseForm from "./expense-form"
import { useTransactions } from "@/hooks/use-transactions"

export default function Transactions() {
  const [transactionType, setTransactionType] = useState<"all" | "Sales" | "Purchase" | "Expense">("all")
  const [openDialog, setOpenDialog] = useState<string | null>(null)

  const queryType = transactionType === "all" ? undefined : transactionType
  const { transactions, loading, error, addTransaction, deleteTransaction } = useTransactions(queryType)

  const handleAddTransaction = async (data: any) => {
    const success = await addTransaction(data)
    if (success) {
      setOpenDialog(null)
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      await deleteTransaction(id)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Posted":
        return "bg-green-900 text-green-200"
      case "Pending":
        return "bg-yellow-900 text-yellow-200"
      case "Draft":
        return "bg-gray-700 text-gray-300"
      default:
        return "bg-gray-700 text-gray-300"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Sales":
        return "text-green-400"
      case "Purchase":
        return "text-red-400"
      case "Expense":
        return "text-orange-400"
      default:
        return "text-gray-400"
    }
  }

  if (error) {
    return (
      <div className="p-8">
        <Card className="bg-red-500/10 border-red-500/20 p-6">
          <p className="text-red-500">Error: {error}</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Transactions</h2>
          <p className="text-muted-foreground mt-2">Record sales invoices, purchase bills, and expenses</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={openDialog === "sales"} onOpenChange={(open) => setOpenDialog(open ? "sales" : null)}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Plus size={18} />
                Sales Invoice
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Sales Invoice</DialogTitle>
              </DialogHeader>
              <SalesInvoiceForm onSubmit={handleAddTransaction} onCancel={() => setOpenDialog(null)} />
            </DialogContent>
          </Dialog>

          <Dialog open={openDialog === "purchase"} onOpenChange={(open) => setOpenDialog(open ? "purchase" : null)}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Plus size={18} />
                Purchase Bill
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Purchase Bill</DialogTitle>
              </DialogHeader>
              <PurchaseBillForm onSubmit={handleAddTransaction} onCancel={() => setOpenDialog(null)} />
            </DialogContent>
          </Dialog>

          <Dialog open={openDialog === "expense"} onOpenChange={(open) => setOpenDialog(open ? "expense" : null)}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus size={18} />
                Expense Entry
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border max-w-2xl">
              <DialogHeader>
                <DialogTitle>Record Expense</DialogTitle>
              </DialogHeader>
              <ExpenseForm onSubmit={handleAddTransaction} onCancel={() => setOpenDialog(null)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <Card className="bg-card border-border p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={18} className="text-muted-foreground" />
          <span className="font-medium text-foreground">Filter by Type</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {["all", "Sales", "Purchase", "Expense"].map((type) => (
            <button
              key={type}
              onClick={() => setTransactionType(type as any)}
              className={`px-4 py-2 rounded-lg transition-all text-sm font-medium capitalize ${
                transactionType === type
                  ? "bg-primary text-primary-foreground"
                  : "bg-sidebar text-muted-foreground hover:text-foreground"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </Card>

      {/* Transactions Table */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-sidebar">
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Invoice #</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Description</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">Amount</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-muted-foreground">Status</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="animate-spin" size={18} />
                      <span className="text-muted-foreground">Loading transactions...</span>
                    </div>
                  </td>
                </tr>
              ) : transactions.length > 0 ? (
                transactions.map((transaction) => (
                  <tr key={transaction._id} className="hover:bg-sidebar transition-colors">
                    <td className="px-6 py-4 text-sm text-foreground">
                      {new Date(transaction.date).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`capitalize font-medium ${getTypeColor(transaction.type)}`}>
                        {transaction.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{transaction.invoiceNumber}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{transaction.description}</td>
                    <td className="px-6 py-4 text-sm text-right font-semibold text-foreground">
                      ₹{transaction.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(transaction.status)}`}
                      >
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDelete(transaction._id)}
                        className="text-destructive hover:text-destructive/80 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-muted-foreground">
                    No transactions found. Create your first transaction to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Total Sales</p>
          <p className="text-2xl font-bold text-green-400 mt-1">
            ₹
            {transactions
              .filter((t) => t.type === "Sales")
              .reduce((sum, t) => sum + t.amount, 0)
              .toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Total Purchases</p>
          <p className="text-2xl font-bold text-red-400 mt-1">
            ₹
            {transactions
              .filter((t) => t.type === "Purchase")
              .reduce((sum, t) => sum + t.amount, 0)
              .toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Total Expenses</p>
          <p className="text-2xl font-bold text-orange-400 mt-1">
            ₹
            {transactions
              .filter((t) => t.type === "Expense")
              .reduce((sum, t) => sum + t.amount, 0)
              .toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </p>
        </Card>
      </div>
    </div>
  )
}
