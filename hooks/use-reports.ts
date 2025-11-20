"use client"

import { useState, useEffect } from "react"

interface TrialBalanceData {
  data: Array<{
    _id: string
    code: string
    name: string
    group: string
    debit: number
    credit: number
    balance: number
  }>
  totalDebit: number
  totalCredit: number
  isBalanced: boolean
}

interface ProfitLossData {
  income: Array<{ _id: string; code: string; name: string; amount: number }>
  expenses: Array<{ _id: string; code: string; name: string; amount: number }>
  totalIncome: number
  totalExpense: number
  netProfit: number
}

export function useTrialBalance() {
  const [data, setData] = useState<TrialBalanceData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchTrialBalance()
  }, [])

  async function fetchTrialBalance() {
    try {
      setLoading(true)
      const response = await fetch("/api/reports/trial-balance")
      if (!response.ok) throw new Error("Failed to fetch trial balance")
      const result = await response.json()
      setData(result)
      setError(null)
    } catch (err: any) {
      setError(err.message)
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, error, refetch: fetchTrialBalance }
}

export function useProfitLoss() {
  const [data, setData] = useState<ProfitLossData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchProfitLoss()
  }, [])

  async function fetchProfitLoss() {
    try {
      setLoading(true)
      const response = await fetch("/api/reports/profit-loss")
      if (!response.ok) throw new Error("Failed to fetch profit & loss")
      const result = await response.json()
      setData(result)
      setError(null)
    } catch (err: any) {
      setError(err.message)
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, error, refetch: fetchProfitLoss }
}
