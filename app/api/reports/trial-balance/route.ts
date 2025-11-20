import { connectToDatabase } from "@/lib/mongodb"

export async function GET() {
  try {
    const { db } = await connectToDatabase()

    const accounts = await db.collection("accounts").find({ isActive: true }).toArray()
    const transactions = await db.collection("transactions").find({}).toArray()

    const result = accounts.map((account: any) => {
      let debit = account.openingBalance || 0
      let credit = 0

      // Calculate debits and credits from transactions
      transactions.forEach((trans: any) => {
        if (trans.type === "Sales" || trans.type === "Receipt") {
          if (account.group === "Income") credit += trans.amount
          if (account.group === "Assets") debit += trans.amount
        } else if (trans.type === "Purchase" || trans.type === "Expense") {
          if (account.group === "Expense") debit += trans.amount
          if (account.group === "Liabilities") credit += trans.amount
        }
      })

      return {
        _id: account._id,
        code: account.code,
        name: account.name,
        group: account.group,
        debit,
        credit,
        balance: debit - credit,
      }
    })

    const totalDebit = result.reduce((sum: number, acc: any) => sum + acc.debit, 0)
    const totalCredit = result.reduce((sum: number, acc: any) => sum + acc.credit, 0)

    return Response.json({
      data: result,
      totalDebit,
      totalCredit,
      isBalanced: Math.abs(totalDebit - totalCredit) < 0.01,
    })
  } catch (error) {
    console.error("[API] Error generating trial balance:", error)
    return Response.json({ error: "Failed to generate trial balance" }, { status: 500 })
  }
}
