"use client"

import Overview from "./overview"
import ChartOfAccounts from "./chart-of-accounts"
import Transactions from "./transactions"
import Reports from "./reports"
import BankReconciliation from "./bank-reconciliation"
import YearEndClosing from "./year-end-closing"
import Settings from "./settings"

interface MainContentProps {
  currentSection: string
}

export default function MainContent({ currentSection }: MainContentProps) {
  const renderSection = () => {
    switch (currentSection) {
      case "overview":
        return <Overview />
      case "chart-of-accounts":
        return <ChartOfAccounts />
      case "transactions":
        return <Transactions />
      case "reports":
        return <Reports />
      case "bank-reconciliation":
        return <BankReconciliation />
      case "year-end-closing":
        return <YearEndClosing />
      case "settings":
        return <Settings />
      default:
        return <Overview />
    }
  }

  return <main className="flex-1 overflow-auto bg-gradient-to-b from-background to-background">{renderSection()}</main>
}
