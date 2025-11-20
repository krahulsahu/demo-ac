"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

interface SalesInvoiceFormProps {
  onSubmit: (data: any) => void
  onCancel: () => void
}

export default function SalesInvoiceForm({ onSubmit, onCancel }: SalesInvoiceFormProps) {
  const [formData, setFormData] = useState({
    type: "Sales",
    invoiceNumber: `INV-${Date.now()}`,
    date: new Date().toISOString().split("T")[0],
    description: "",
    party: "",
    paymentMethod: "Bank",
  })

  const [lineItems, setLineItems] = useState([{ id: 1, description: "", quantity: 1, rate: "", amount: 0 }])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const totalAmount = lineItems.reduce((sum, item) => sum + (item.amount || 0), 0)
      await onSubmit({
        ...formData,
        date: new Date(formData.date).toISOString(),
        amount: totalAmount,
        lineItems: lineItems.map(({ id, ...rest }) => rest),
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleLineItemChange = (id: number, field: string, value: any) => {
    setLineItems((items) =>
      items.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: value }
          if (field === "quantity" || field === "rate") {
            const qty = field === "quantity" ? Number.parseFloat(value) || 0 : Number.parseFloat(item.quantity) || 0
            const rate = field === "rate" ? Number.parseFloat(value) || 0 : Number.parseFloat(item.rate) || 0
            updated.amount = qty * rate
          }
          return updated
        }
        return item
      }),
    )
  }

  const addLineItem = () => {
    setLineItems([
      ...lineItems,
      {
        id: Math.max(...lineItems.map((i) => i.id), 0) + 1,
        description: "",
        quantity: 1,
        rate: "",
        amount: 0,
      },
    ])
  }

  const removeLineItem = (id: number) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((item) => item.id !== id))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-foreground">Invoice Number</label>
          <input
            type="text"
            name="invoiceNumber"
            value={formData.invoiceNumber}
            onChange={handleChange}
            placeholder="INV-001"
            className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isSubmitting}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isSubmitting}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-foreground">Customer Name</label>
          <input
            type="text"
            name="party"
            value={formData.party}
            onChange={handleChange}
            placeholder="e.g., ABC Corporation"
            className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isSubmitting}
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Payment Method</label>
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isSubmitting}
          >
            <option>Bank</option>
            <option>Cash</option>
            <option>Credit Card</option>
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Notes</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Optional notes"
          rows={2}
          className="w-full mt-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          disabled={isSubmitting}
        />
      </div>

      {/* Line Items */}
      <div>
        <label className="text-sm font-medium text-foreground">Items</label>
        <div className="mt-2 space-y-2">
          {lineItems.map((item, idx) => (
            <div key={item.id} className="grid grid-cols-12 gap-2">
              <input
                type="text"
                value={item.description}
                onChange={(e) => handleLineItemChange(item.id, "description", e.target.value)}
                placeholder="Description"
                className="col-span-4 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                disabled={isSubmitting}
              />
              <input
                type="number"
                value={item.quantity}
                onChange={(e) => handleLineItemChange(item.id, "quantity", e.target.value)}
                placeholder="Qty"
                className="col-span-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                disabled={isSubmitting}
              />
              <input
                type="number"
                value={item.rate}
                onChange={(e) => handleLineItemChange(item.id, "rate", e.target.value)}
                placeholder="Rate"
                className="col-span-2 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                disabled={isSubmitting}
              />
              <div className="col-span-2 px-3 py-2 bg-sidebar border border-border rounded-lg text-foreground text-sm flex items-center justify-between">
                <span>₹{item.amount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>
                {lineItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLineItem(item.id)}
                    className="text-destructive hover:text-destructive/80 ml-2"
                    disabled={isSubmitting}
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addLineItem}
          className="mt-2 bg-transparent"
          disabled={isSubmitting}
        >
          + Add Item
        </Button>
      </div>

      <div className="bg-sidebar p-4 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-foreground">Total Amount:</span>
          <span className="text-lg font-bold text-accent">
            ₹
            {lineItems
              .reduce((sum, item) => sum + item.amount, 0)
              .toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      <div className="flex gap-2 pt-4 justify-end">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create Invoice"}
        </Button>
      </div>
    </form>
  )
}
