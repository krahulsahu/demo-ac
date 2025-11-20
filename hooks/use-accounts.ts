"use client"

import { useState, useEffect } from "react"

interface Account {
  _id: string
  code: string
  name: string
  group: string
  type: string
  openingBalance: number
  description?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export function useAccounts(group?: string) {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchAccounts()
  }, [group])

  async function fetchAccounts() {
    try {
      setLoading(true)
      const url = group ? `/api/accounts?group=${group}` : "/api/accounts"
      const response = await fetch(url)
      if (!response.ok) throw new Error("Failed to fetch accounts")
      const data = await response.json()
      setAccounts(data)
      setError(null)
    } catch (err: any) {
      setError(err.message)
      setAccounts([])
    } finally {
      setLoading(false)
    }
  }

  async function addAccount(accountData: Omit<Account, "_id" | "createdAt" | "updatedAt">) {
    try {
      const response = await fetch("/api/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(accountData),
      })
      if (!response.ok) throw new Error("Failed to create account")
      await fetchAccounts()
      return true
    } catch (err: any) {
      setError(err.message)
      return false
    }
  }

  async function updateAccount(id: string, accountData: Partial<Account>) {
    try {
      const response = await fetch(`/api/accounts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(accountData),
      })
      if (!response.ok) throw new Error("Failed to update account")
      await fetchAccounts()
      return true
    } catch (err: any) {
      setError(err.message)
      return false
    }
  }

  async function deleteAccount(id: string) {
    try {
      const response = await fetch(`/api/accounts/${id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete account")
      await fetchAccounts()
      return true
    } catch (err: any) {
      setError(err.message)
      return false
    }
  }

  return { accounts, loading, error, fetchAccounts, addAccount, updateAccount, deleteAccount }
}
