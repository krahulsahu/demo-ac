import { connectToDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const { db } = await connectToDatabase()

    const transaction = await db.collection("transactions").findOne({ _id: new ObjectId(id) })
    if (!transaction) {
      return Response.json({ error: "Transaction not found" }, { status: 404 })
    }
    return Response.json(transaction)
  } catch (error) {
    console.error("[API] Error fetching transaction:", error)
    return Response.json({ error: "Failed to fetch transaction" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const { db } = await connectToDatabase()
    const body = await request.json()

    const update: any = {
      description: body.description,
      amount: Number.parseFloat(body.amount) || 0,
      party: body.party,
      paymentMethod: body.paymentMethod,
      status: body.status,
      updatedAt: new Date(),
    }

    if (body.lineItems) {
      update.lineItems = body.lineItems
    }

    const result = await db.collection("transactions").updateOne({ _id: new ObjectId(id) }, { $set: update })

    if (result.matchedCount === 0) {
      return Response.json({ error: "Transaction not found" }, { status: 404 })
    }

    return Response.json({ message: "Transaction updated" })
  } catch (error) {
    console.error("[API] Error updating transaction:", error)
    return Response.json({ error: "Failed to update transaction" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const { db } = await connectToDatabase()

    await db
      .collection("transactions")
      .updateOne({ _id: new ObjectId(id) }, { $set: { status: "Cancelled", updatedAt: new Date() } })

    return Response.json({ message: "Transaction deleted" })
  } catch (error) {
    console.error("[API] Error deleting transaction:", error)
    return Response.json({ error: "Failed to delete transaction" }, { status: 500 })
  }
}
