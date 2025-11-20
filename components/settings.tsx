"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Settings() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground">Settings</h2>
        <p className="text-muted-foreground mt-2">Configure your accounting system</p>
      </div>

      <div className="max-w-2xl space-y-6">
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold text-foreground">Company Information</h3>
          <p className="text-sm text-muted-foreground mt-2">Update your company details and preferences</p>
          <Button className="mt-4">Edit</Button>
        </Card>

        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold text-foreground">User Management</h3>
          <p className="text-sm text-muted-foreground mt-2">Manage users and their permissions</p>
          <Button className="mt-4">Manage Users</Button>
        </Card>

        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold text-foreground">Financial Year</h3>
          <p className="text-sm text-muted-foreground mt-2">Set your accounting financial year</p>
          <Button className="mt-4">Configure</Button>
        </Card>
      </div>
    </div>
  )
}
