"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import TrialBalance from "./trial-balance"
import ProfitLoss from "./profit-loss"
import BalanceSheet from "./balance-sheet"
import Ledger from "./ledger"

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState("trial-balance")

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground">Financial Reports</h2>
        <p className="text-muted-foreground mt-2">Generate and analyze financial statements</p>
      </div>

      {/* Report Tabs */}
      <Tabs defaultValue="trial-balance" className="w-full">
        <TabsList className="bg-sidebar border border-border">
          <TabsTrigger value="trial-balance">Trial Balance</TabsTrigger>
          <TabsTrigger value="profit-loss">P&L Statement</TabsTrigger>
          <TabsTrigger value="balance-sheet">Balance Sheet</TabsTrigger>
          <TabsTrigger value="ledger">Ledger</TabsTrigger>
        </TabsList>

        <TabsContent value="trial-balance" className="mt-6">
          <TrialBalance />
        </TabsContent>

        <TabsContent value="profit-loss" className="mt-6">
          <ProfitLoss />
        </TabsContent>

        <TabsContent value="balance-sheet" className="mt-6">
          <BalanceSheet />
        </TabsContent>

        <TabsContent value="ledger" className="mt-6">
          <Ledger />
        </TabsContent>
      </Tabs>
    </div>
  )
}
