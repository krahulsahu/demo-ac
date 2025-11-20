"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle, Archive } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

interface ClosingTask {
  id: string
  name: string
  description: string
  completed: boolean
  critical: boolean
}

const closingTasks: ClosingTask[] = [
  {
    id: "rec",
    name: "Complete Bank Reconciliation",
    description: "Ensure all bank statements are reconciled",
    completed: true,
    critical: true,
  },
  {
    id: "ar",
    name: "Review Accounts Receivable",
    description: "Verify all customer invoices and receipts",
    completed: true,
    critical: true,
  },
  {
    id: "ap",
    name: "Review Accounts Payable",
    description: "Verify all vendor bills and payments",
    completed: false,
    critical: true,
  },
  {
    id: "inv",
    name: "Inventory Verification",
    description: "Physical count and reconcile with records",
    completed: false,
    critical: false,
  },
  {
    id: "deprec",
    name: "Record Depreciation",
    description: "Post depreciation entries for fixed assets",
    completed: false,
    critical: false,
  },
  {
    id: "adj",
    name: "Make Adjusting Entries",
    description: "Record accruals, prepayments, and other adjustments",
    completed: false,
    critical: false,
  },
]

export default function YearEndClosing() {
  const [tasks, setTasks] = useState(closingTasks)
  const [isClosingDialogOpen, setIsClosingDialogOpen] = useState(false)
  const [closingYear, setClosingYear] = useState("2024-2025")

  const toggleTask = (id: string) => {
    setTasks((prevTasks) => prevTasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  const completedCount = tasks.filter((t) => t.completed).length
  const totalTasks = tasks.length
  const completionPercentage = Math.round((completedCount / totalTasks) * 100)
  const criticalTasksCompleted = tasks.filter((t) => t.critical && t.completed).length
  const criticalTasks = tasks.filter((t) => t.critical).length
  const canClose = criticalTasksCompleted === criticalTasks

  const handleYearEndClose = () => {
    console.log("Closing year:", closingYear)
    setIsClosingDialogOpen(false)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Year-End Closing</h2>
          <p className="text-muted-foreground mt-2">Close accounting period and finalize records</p>
        </div>
      </div>

      {/* Closing Progress */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Completion Progress</p>
          <p className="text-2xl font-bold text-accent mt-1">{completionPercentage}%</p>
          <div className="w-full bg-sidebar rounded-full h-2 mt-2">
            <div className="bg-accent h-2 rounded-full transition-all" style={{ width: `${completionPercentage}%` }} />
          </div>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Tasks Completed</p>
          <p className="text-2xl font-bold text-green-400 mt-1">
            {completedCount}/{totalTasks}
          </p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Critical Tasks</p>
          <p className={`text-2xl font-bold mt-1 ${canClose ? "text-green-400" : "text-red-400"}`}>
            {criticalTasksCompleted}/{criticalTasks}
          </p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-xs text-muted-foreground">Current Year</p>
          <p className="text-2xl font-bold text-blue-400 mt-1">2024-2025</p>
        </Card>
      </div>

      {/* Status Alert */}
      {!canClose ? (
        <Card className="bg-red-900/20 border border-red-800 p-4 mb-8 flex items-center gap-3">
          <AlertCircle className="text-red-400" size={20} />
          <p className="text-red-300 text-sm font-medium">
            Complete all critical tasks before closing the financial year.
          </p>
        </Card>
      ) : (
        <Card className="bg-green-900/20 border border-green-800 p-4 mb-8 flex items-center gap-3">
          <CheckCircle className="text-green-400" size={20} />
          <p className="text-green-300 text-sm font-medium">
            All critical tasks completed. You can now proceed with year-end closing.
          </p>
        </Card>
      )}

      {/* Closing Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Critical Tasks */}
        <Card className="lg:col-span-2 bg-card border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <AlertCircle size={20} className="text-red-400" />
            Critical Tasks
          </h3>
          <div className="space-y-3">
            {tasks
              .filter((t) => t.critical)
              .map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-sidebar transition-colors cursor-pointer"
                  onClick={() => toggleTask(task.id)}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 mt-0.5 flex items-center justify-center flex-shrink-0 ${
                      task.completed ? "bg-green-500 border-green-500" : "border-muted-foreground"
                    }`}
                  >
                    {task.completed && <CheckCircle size={16} className="text-background" />}
                  </div>
                  <div className="flex-1">
                    <p
                      className={`font-medium ${task.completed ? "text-muted-foreground line-through" : "text-foreground"}`}
                    >
                      {task.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                  </div>
                </div>
              ))}
          </div>
        </Card>

        {/* Optional Tasks */}
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Optional Tasks</h3>
          <div className="space-y-3">
            {tasks
              .filter((t) => !t.critical)
              .map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-sidebar transition-colors cursor-pointer"
                  onClick={() => toggleTask(task.id)}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 mt-0.5 flex items-center justify-center flex-shrink-0 ${
                      task.completed ? "bg-accent border-accent" : "border-muted-foreground"
                    }`}
                  >
                    {task.completed && <CheckCircle size={16} className="text-background" />}
                  </div>
                  <div className="flex-1">
                    <p
                      className={`font-medium text-sm ${task.completed ? "text-muted-foreground line-through" : "text-foreground"}`}
                    >
                      {task.name}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>

      {/* Closing Actions */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Closing Actions</h3>
        <div className="space-y-4">
          <div className="p-4 bg-sidebar rounded-lg">
            <h4 className="font-semibold text-foreground mb-2">What happens when you close the year?</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                All income and expense accounts will be closed
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                Net profit/loss will be transferred to Capital Account
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                Balance sheet accounts will carry forward
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-400 flex-shrink-0" />A new financial year will be created
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                Previous year data remains archived
              </li>
            </ul>
          </div>

          <div className="flex gap-2">
            <Dialog open={isClosingDialogOpen} onOpenChange={setIsClosingDialogOpen}>
              <DialogTrigger asChild>
                <Button disabled={!canClose} className="gap-2">
                  <Archive size={18} />
                  Close Financial Year
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border max-w-md">
                <DialogHeader>
                  <DialogTitle>Confirm Year-End Closing</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="p-4 bg-sidebar rounded-lg">
                    <p className="text-sm text-muted-foreground">Financial Year</p>
                    <p className="text-lg font-bold text-foreground mt-1">{closingYear}</p>
                  </div>
                  <div className="p-4 bg-yellow-900/20 border border-yellow-800 rounded-lg">
                    <p className="text-yellow-300 text-sm font-medium">
                      ⚠️ This action cannot be undone. Make sure all data is verified before proceeding.
                    </p>
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button variant="outline" onClick={() => setIsClosingDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleYearEndClose} className="bg-green-600 hover:bg-green-700">
                      Confirm Closing
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            <Button variant="outline">Download Archive</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
