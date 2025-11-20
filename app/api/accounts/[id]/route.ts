import { connectToDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const { db } = await connectToDatabase()

    const account = await db.collection("accounts").findOne({ _id: new ObjectId(id) })
    if (!account) {
      return Response.json({ error: "Account not found" }, { status: 404 })
    }
    return Response.json(account)
  } catch (error) {
    console.error("[API] Error fetching account:", error)
    return Response.json({ error: "Failed to fetch account" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const { db } = await connectToDatabase()
    const body = await request.json()

    const result = await db.collection("accounts").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          name: body.name,
          type: body.type,
          openingBalance: Number.parseFloat(body.openingBalance) || 0,
          description: body.description,
          updatedAt: new Date(),
        },
      },
    )

    if (result.matchedCount === 0) {
      return Response.json({ error: "Account not found" }, { status: 404 })
    }

    return Response.json({ message: "Account updated" })
  } catch (error) {
    console.error("[API] Error updating account:", error)
    return Response.json({ error: "Failed to update account" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const { db } = await connectToDatabase()

    await db
      .collection("accounts")
      .updateOne({ _id: new ObjectId(id) }, { $set: { isActive: false, updatedAt: new Date() } })

    return Response.json({ message: "Account deleted" })
  } catch (error) {
    console.error("[API] Error deleting account:", error)
    return Response.json({ error: "Failed to delete account" }, { status: 500 })
  }
}
