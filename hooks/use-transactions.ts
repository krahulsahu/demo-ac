"use client"

import { useState, useEffect } from "react"

interface LineItem {
  description: string
  quantity: number
  rate: number
  amount: number
}

interface Transaction {
  _id: string
  type: string
  invoiceNumber: string
  date: string
  description: string
  amount: number
  lineItems?: LineItem[]
  party?: string
  paymentMethod?: string
  status: string
  createdAt: string
  updatedAt: string
}

export function useTransactions(type?: string) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchTransactions()
  }, [type])

  async function fetchTransactions() {
    try {
      setLoading(true)
      const url = type ? `/api/transactions?type=${type}` : "/api/transactions"
      const response = await fetch(url)
      if (!response.ok) throw new Error("Failed to fetch transactions")
      const data = await response.json()
      setTransactions(data)
      setError(null)
    } catch (err: any) {
      setError(err.message)
      setTransactions([])
    } finally {
      setLoading(false)
    }
  }

  async function addTransaction(transactionData: Omit<Transaction, "_id" | "createdAt" | "updatedAt">) {
    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(transactionData),
      })
      if (!response.ok) throw new Error("Failed to create transaction")
      await fetchTransactions()
      return true
    } catch (err: any) {
      setError(err.message)
      return false
    }
  }

  async function updateTransaction(id: string, transactionData: Partial<Transaction>) {
    try {
      const response = await fetch(`/api/transactions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(transactionData),
      })
      if (!response.ok) throw new Error("Failed to update transaction")
      await fetchTransactions()
      return true
    } catch (err: any) {
      setError(err.message)
      return false
    }
  }

  async function deleteTransaction(id: string) {
    try {
      const response = await fetch(`/api/transactions/${id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete transaction")
      await fetchTransactions()
      return true
    } catch (err: any) {
      setError(err.message)
      return false
    }
  }

  return { transactions, loading, error, fetchTransactions, addTransaction, updateTransaction, deleteTransaction }
}
