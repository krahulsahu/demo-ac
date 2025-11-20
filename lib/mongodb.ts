import { MongoClient, type Db } from "mongodb"

let cachedClient: MongoClient | null = null
let cachedDb: Db | null = null

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb }
  }

  const client = new MongoClient(process.env.MONGODB_URI || "mongodb://localhost:27017")

  try {
    await client.connect()
    const db = client.db("accounting_system")

    // Create collections and indexes
    const collections = ["accounts", "transactions", "journal_entries", "ledger_entries", "bank_statements"]

    for (const collection of collections) {
      const exists = (await db.listCollections({ name: collection }).toArray()).length > 0
      if (!exists) {
        await db.createCollection(collection)
      }
    }

    // Create indexes
    await db.collection("accounts").createIndex({ code: 1 }, { unique: true })
    await db.collection("transactions").createIndex({ invoiceNumber: 1 }, { unique: true })
    await db.collection("transactions").createIndex({ date: -1 })
    await db.collection("journal_entries").createIndex({ date: -1 })
    await db.collection("ledger_entries").createIndex({ accountId: 1, date: -1 })

    cachedClient = client
    cachedDb = db

    return { client, db }
  } catch (error) {
    console.error("MongoDB connection error:", error)
    throw error
  }
}

export async function closeDatabase() {
  if (cachedClient) {
    await cachedClient.close()
    cachedClient = null
    cachedDb = null
  }
}

export function getDatabase() {
  if (!cachedDb) {
    throw new Error("Database not connected. Call connectToDatabase first.")
  }
  return cachedDb
}
