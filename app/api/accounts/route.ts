import { connectToDatabase } from "@/lib/mongodb"
import type { Account } from "@/lib/db-models"

export async function GET(request: Request) {
  try {
    const { db } = await connectToDatabase()
    const { searchParams } = new URL(request.url)
    const group = searchParams.get("group")

    let query = {}
    if (group) {
      query = { group, isActive: true }
    } else {
      query = { isActive: true }
    }

    const accounts = await db.collection("accounts").find(query).sort({ code: 1 }).toArray()
    return Response.json(accounts)
  } catch (error) {
    console.error("[API] Error fetching accounts:", error)
    return Response.json({ error: "Failed to fetch accounts" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { db } = await connectToDatabase()
    const body = await request.json()

    const account: Account = {
      code: body.code,
      name: body.name,
      group: body.group,
      type: body.type,
      openingBalance: Number.parseFloat(body.openingBalance) || 0,
      description: body.description || "",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection("accounts").insertOne(account)
    return Response.json({ _id: result.insertedId, ...account }, { status: 201 })
  } catch (error: any) {
    if (error.code === 11000) {
      return Response.json({ error: "Account code already exists" }, { status: 400 })
    }
    console.error("[API] Error creating account:", error)
    return Response.json({ error: "Failed to create account" }, { status: 500 })
  }
}
