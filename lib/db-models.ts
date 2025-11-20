import type { ObjectId } from "mongodb"

// Account Types
export enum AccountGroup {
  ASSETS = "Assets",
  LIABILITIES = "Liabilities",
  EQUITY = "Equity",
  INCOME = "Income",
  EXPENSE = "Expense",
}

export enum AccountType {
  CASH = "Cash",
  BANK = "Bank",
  CUSTOMER = "Customer",
  VENDOR = "Vendor",
  INVENTORY = "Inventory",
  FIXED_ASSET = "Fixed Asset",
  LOAN = "Loan",
  CAPITAL = "Capital",
  SALES = "Sales",
  PURCHASE = "Purchase",
  SALARY = "Salary",
  RENT = "Rent",
  UTILITIES = "Utilities",
  GST = "GST",
}

export interface Account {
  _id?: ObjectId
  code: string
  name: string
  group: AccountGroup
  type: AccountType
  openingBalance: number
  description?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

// Transaction Types
export enum TransactionType {
  SALES = "Sales",
  PURCHASE = "Purchase",
  EXPENSE = "Expense",
  PAYMENT = "Payment",
  RECEIPT = "Receipt",
  JOURNAL = "Journal",
}

export enum TransactionStatus {
  DRAFT = "Draft",
  POSTED = "Posted",
  CANCELLED = "Cancelled",
}

export interface LineItem {
  description: string
  quantity: number
  rate: number
  amount: number
}

export interface Transaction {
  _id?: ObjectId
  type: TransactionType
  invoiceNumber: string
  date: Date
  description: string
  amount: number
  lineItems?: LineItem[]
  party?: string // customer or vendor name
  referenceAccount?: ObjectId
  paymentMethod?: string
  status: TransactionStatus
  createdAt: Date
  updatedAt: Date
}

export interface JournalEntry {
  _id?: ObjectId
  date: Date
  description: string
  reference?: string
  lines: JournalLine[]
  totalDebit: number
  totalCredit: number
  isBalanced: boolean
  createdAt: Date
  updatedAt: Date
}

export interface JournalLine {
  accountId: ObjectId
  accountCode: string
  debit: number
  credit: number
}

export interface LedgerEntry {
  _id?: ObjectId
  accountId: ObjectId
  date: Date
  description: string
  debit: number
  credit: number
  runningBalance: number
  reference?: string
  createdAt: Date
}

export interface BankStatement {
  _id?: ObjectId
  date: Date
  description: string
  amount: number
  transactionId?: ObjectId
  isReconciled: boolean
  createdAt: Date
}
