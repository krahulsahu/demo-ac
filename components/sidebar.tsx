"use client"

import { ChevronRight, BarChart3, FileText, Settings, LogOut, CreditCard, Archive } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  currentSection: string
  onSectionChange: (section: string) => void
}

export default function Sidebar({ currentSection, onSectionChange }: SidebarProps) {
  const menuItems = [
    { id: "overview", label: "Dashboard", icon: BarChart3 },
    { id: "chart-of-accounts", label: "Chart of Accounts", icon: FileText },
    { id: "transactions", label: "Transactions", icon: BarChart3 },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "bank-reconciliation", label: "Bank Reconciliation", icon: CreditCard },
    { id: "year-end-closing", label: "Year-End Closing", icon: Archive },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  return (
    <aside className="w-64 border-r border-border bg-sidebar flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-bold text-sidebar-foreground">AccounTax</h1>
        <p className="text-xs text-muted-foreground mt-1">Enterprise Accounting</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentSection === item.id
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <Icon size={18} />
              <span className="text-sm font-medium">{item.label}</span>
              {isActive && <ChevronRight size={16} className="ml-auto" />}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border space-y-2">
        <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
          <LogOut size={16} />
          Logout
        </Button>
      </div>
    </aside>
  )
}
