import { connectToDatabase } from "@/lib/mongodb"
import { type Transaction, TransactionStatus } from "@/lib/db-models"

export async function GET(request: Request) {
  try {
    const { db } = await connectToDatabase()
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")

    const query: any = { status: { $ne: "Cancelled" } }
    if (type) {
      query.type = type
    }

    const transactions = await db.collection("transactions").find(query).sort({ date: -1 }).toArray()

    return Response.json(transactions)
  } catch (error) {
    console.error("[API] Error fetching transactions:", error)
    return Response.json({ error: "Failed to fetch transactions" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { db } = await connectToDatabase()
    const body = await request.json()

    // Calculate amount from line items
    let amount = 0
    if (body.lineItems && Array.isArray(body.lineItems)) {
      amount = body.lineItems.reduce((sum: number, item: any) => sum + item.amount, 0)
    } else {
      amount = Number.parseFloat(body.amount) || 0
    }

    const transaction: Transaction = {
      type: body.type,
      invoiceNumber: body.invoiceNumber,
      date: new Date(body.date),
      description: body.description,
      amount,
      lineItems: body.lineItems || [],
      party: body.party || "",
      paymentMethod: body.paymentMethod || "",
      status: TransactionStatus.DRAFT,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection("transactions").insertOne(transaction)
    return Response.json({ _id: result.insertedId, ...transaction }, { status: 201 })
  } catch (error: any) {
    console.error("[API] Error creating transaction:", error)
    return Response.json({ error: "Failed to create transaction" }, { status: 500 })
  }
}
