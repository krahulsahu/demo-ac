"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Edit2, Trash2, Filter, Loader2 } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import AccountForm from "./account-form"
import { useAccounts } from "@/hooks/use-accounts"

interface Account {
  _id: string
  code: string
  name: string
  group: string
  type: string
  openingBalance: number
}

const accountGroups = ["All", "Assets", "Liabilities", "Equity", "Income", "Expense"]

export default function ChartOfAccounts() {
  const [selectedGroup, setSelectedGroup] = useState("All")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAccount, setEditingAccount] = useState<any>(null)

  const queryGroup = selectedGroup === "All" ? undefined : selectedGroup
  const { accounts, loading, error, addAccount, updateAccount, deleteAccount } = useAccounts(queryGroup)

  const handleAddAccount = async (data: any) => {
    const success = editingAccount ? await updateAccount(editingAccount._id, data) : await addAccount(data)
    if (success) {
      setEditingAccount(null)
      setIsDialogOpen(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this account?")) {
      await deleteAccount(id)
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
          <h2 className="text-3xl font-bold text-foreground">Chart of Accounts</h2>
          <p className="text-muted-foreground mt-2">Manage all your accounting heads and ledger accounts</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus size={18} />
              Add Account
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingAccount ? "Edit Account" : "Create New Account"}</DialogTitle>
            </DialogHeader>
            <AccountForm
              initialData={editingAccount}
              onSubmit={handleAddAccount}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="bg-card border-border p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={18} className="text-muted-foreground" />
          <span className="font-medium text-foreground">Filter by Group</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {accountGroups.map((group) => (
            <button
              key={group}
              onClick={() => setSelectedGroup(group)}
              className={`px-4 py-2 rounded-lg transition-all text-sm font-medium ${
                selectedGroup === group
                  ? "bg-primary text-primary-foreground"
                  : "bg-sidebar text-muted-foreground hover:text-foreground"
              }`}
            >
              {group}
            </button>
          ))}
        </div>
      </Card>

      {/* Accounts Table */}
      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-sidebar">
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Code</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Account Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Group</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Type</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">Opening Balance</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="animate-spin" size={18} />
                      <span className="text-muted-foreground">Loading accounts...</span>
                    </div>
                  </td>
                </tr>
              ) : accounts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                    No accounts found. Create your first account to get started.
                  </td>
                </tr>
              ) : (
                accounts.map((account) => (
                  <tr key={account._id} className="hover:bg-sidebar transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{account.code}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{account.name}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="px-2 py-1 rounded bg-sidebar text-accent text-xs font-medium">
                        {account.group}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{account.type}</td>
                    <td className="px-6 py-4 text-sm text-right font-semibold text-foreground">
                      ₹{account.openingBalance.toLocaleString("en-IN")}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            setEditingAccount(account)
                            setIsDialogOpen(true)
                          }}
                          className="p-1 hover:bg-sidebar rounded transition-colors"
                        >
                          <Edit2 size={16} className="text-muted-foreground hover:text-foreground" />
                        </button>
                        <button
                          onClick={() => handleDelete(account._id)}
                          className="p-1 hover:bg-sidebar rounded transition-colors"
                        >
                          <Trash2 size={16} className="text-destructive" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Total Accounts</p>
          <p className="text-2xl font-bold text-foreground mt-1">{accounts.length}</p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Total Assets</p>
          <p className="text-2xl font-bold text-green-500 mt-1">
            ₹
            {accounts
              .filter((a) => a.group === "Assets")
              .reduce((sum, a) => sum + a.openingBalance, 0)
              .toLocaleString("en-IN")}
          </p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Total Liabilities</p>
          <p className="text-2xl font-bold text-red-500 mt-1">
            ₹
            {accounts
              .filter((a) => a.group === "Liabilities")
              .reduce((sum, a) => sum + a.openingBalance, 0)
              .toLocaleString("en-IN")}
          </p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Total Equity</p>
          <p className="text-2xl font-bold text-blue-500 mt-1">
            ₹
            {accounts
              .filter((a) => a.group === "Equity")
              .reduce((sum, a) => sum + a.openingBalance, 0)
              .toLocaleString("en-IN")}
          </p>
        </Card>
      </div>
    </div>
  )
}
