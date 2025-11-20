import { connectToDatabase } from "@/lib/mongodb"

export async function GET() {
  try {
    const { db } = await connectToDatabase()

    const accounts = await db.collection("accounts").find({ isActive: true }).toArray()
    const transactions = await db.collection("transactions").find({}).toArray()

    const incomeAccounts = accounts.filter((a: any) => a.group === "Income")
    const expenseAccounts = accounts.filter((a: any) => a.group === "Expense")

    const income = incomeAccounts.map((account: any) => {
      let amount = 0
      transactions.forEach((trans: any) => {
        if (trans.type === "Sales") amount += trans.amount
      })
      return { _id: account._id, code: account.code, name: account.name, amount }
    })

    const expenses = expenseAccounts.map((account: any) => {
      let amount = 0
      transactions.forEach((trans: any) => {
        if (trans.type === "Expense" || trans.type === "Purchase") amount += trans.amount
      })
      return { _id: account._id, code: account.code, name: account.name, amount }
    })

    const totalIncome = income.reduce((sum: number, acc: any) => sum + acc.amount, 0)
    const totalExpense = expenses.reduce((sum: number, acc: any) => sum + acc.amount, 0)
    const netProfit = totalIncome - totalExpense

    return Response.json({
      income,
      totalIncome,
      expenses,
      totalExpense,
      netProfit,
    })
  } catch (error) {
    console.error("[API] Error generating P&L:", error)
    return Response.json({ error: "Failed to generate P&L" }, { status: 500 })
  }
}
