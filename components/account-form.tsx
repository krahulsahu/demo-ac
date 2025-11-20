"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

interface AccountFormProps {
  initialData?: any
  onSubmit: (data: any) => void
  onCancel: () => void
}

export default function AccountForm({ initialData, onSubmit, onCancel }: AccountFormProps) {
  const [formData, setFormData] = useState(
    initialData || {
      code: "",
      name: "",
      group: "Assets",
      type: "Cash",
      openingBalance: 0,
      description: "",
    },
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const accountTypes = {
    Assets: ["Cash", "Bank", "Customer", "Inventory", "Fixed Asset"],
    Liabilities: ["Loan", "Vendor"],
    Equity: ["Capital"],
    Income: ["Sales"],
    Expense: ["Salary", "Rent", "Utilities", "GST"],
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await onSubmit(formData)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev: any) => ({
      ...prev,
      [name]: name === "openingBalance" ? Number.parseFloat(value) || 0 : value,
    }))
  }

  const currentTypes = accountTypes[formData.group as keyof typeof accountTypes] || []

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-foreground">Account Code *</label>
          <input
            type="text"
            name="code"
            value={formData.code}
            onChange={handleChange}
            placeholder="e.g., 1001"
            className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
            disabled={isSubmitting}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Account Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Cash in Hand"
            className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
            disabled={isSubmitting}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-foreground">Group *</label>
          <select
            name="group"
            value={formData.group}
            onChange={handleChange}
            className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isSubmitting}
          >
            <option>Assets</option>
            <option>Liabilities</option>
            <option>Equity</option>
            <option>Income</option>
            <option>Expense</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Type *</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isSubmitting}
          >
            {currentTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Opening Balance</label>
        <input
          type="number"
          name="openingBalance"
          value={formData.openingBalance}
          onChange={handleChange}
          placeholder="0"
          step="0.01"
          className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          disabled={isSubmitting}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Optional description"
          className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none h-20"
          disabled={isSubmitting}
        />
      </div>

      <div className="flex gap-2 pt-4 justify-end">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : initialData ? "Update Account" : "Create Account"}
        </Button>
      </div>
    </form>
  )
}
