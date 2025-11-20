# AccounTax - Accounting System Setup Guide

## Prerequisites
- Node.js 18+ installed
- MongoDB running locally on `mongodb://localhost:27017`
- npm or yarn package manager

## Environment Setup

1. **Copy the environment template:**
\`\`\`bash
cp .env.local.example .env.local
\`\`\`

2. **Update MongoDB URI (if using remote MongoDB):**
\`\`\`
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
\`\`\`

3. **Start MongoDB locally (if not running):**
\`\`\`bash
# macOS with Homebrew
brew services start mongodb-community

# Linux
sudo service mongod start

# Windows
mongod
\`\`\`

## Installation

1. **Install dependencies:**
\`\`\`bash
npm install
\`\`\`

2. **Start the development server:**
\`\`\`bash
npm run dev
\`\`\`

3. **Open in browser:**
\`\`\`
http://localhost:3000
\`\`\`

## Database Initialization

The system automatically creates collections on first connection:
- `accounts` - Chart of Accounts
- `transactions` - Sales, Purchase, Expense entries
- `journal_entries` - Journal entries
- `ledger_entries` - Ledger postings
- `bank_statements` - Bank reconciliation data

## System Features

### Chart of Accounts Module
- Create/Edit/Delete accounts
- Organize by Account Groups (Assets, Liabilities, Equity, Income, Expense)
- Set opening balances
- Track account types

### Transaction Management
- **Sales Invoices** - Create with line items
- **Purchase Bills** - Record vendor bills
- **Expense Entries** - Record business expenses
- All transactions stored in MongoDB

### Financial Reports
- **Trial Balance** - Verify accounting equation
- **P&L Statement** - Income and expense analysis
- **Balance Sheet** - Asset, liability, equity overview
- **Ledger** - Account-wise transaction history

### Data Entry Features
- No dummy data - All data is real from your database
- Automatic calculations for line items
- Real-time balance updates
- Date-based filtering and sorting

## API Endpoints

### Accounts
- `GET /api/accounts` - List all accounts
- `GET /api/accounts?group=Assets` - Filter by group
- `POST /api/accounts` - Create account
- `PUT /api/accounts/[id]` - Update account
- `DELETE /api/accounts/[id]` - Delete account

### Transactions
- `GET /api/transactions` - List all transactions
- `GET /api/transactions?type=Sales` - Filter by type
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/[id]` - Update transaction
- `DELETE /api/transactions/[id]` - Delete transaction

### Reports
- `GET /api/reports/trial-balance` - Trial balance report
- `GET /api/reports/profit-loss` - P&L report

## MongoDB Collections Structure

### Accounts
\`\`\`json
{
  "_id": ObjectId,
  "code": "1001",
  "name": "Cash in Hand",
  "group": "Assets",
  "type": "Cash",
  "openingBalance": 50000,
  "description": "Main cash account",
  "isActive": true,
  "createdAt": Date,
  "updatedAt": Date
}
\`\`\`

### Transactions
\`\`\`json
{
  "_id": ObjectId,
  "type": "Sales",
  "invoiceNumber": "INV-001",
  "date": Date,
  "description": "Sale to ABC Corp",
  "amount": 50000,
  "lineItems": [
    {
      "description": "Product A",
      "quantity": 10,
      "rate": 5000,
      "amount": 50000
    }
  ],
  "party": "ABC Corporation",
  "paymentMethod": "Bank",
  "status": "Draft",
  "createdAt": Date,
  "updatedAt": Date
}
\`\`\`

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongo` or `mongosh`
- Check MONGODB_URI in .env.local
- Verify connection string format

### Port 3000 Already in Use
\`\`\`bash
npm run dev -- -p 3001
\`\`\`

### Missing Environment Variables
- Copy .env.local.example to .env.local
- Update values for your setup

## Next Steps

1. Add Chart of Accounts entries
2. Record your first Sales Invoice
3. Create Purchase Bills
4. Record Expenses
5. Generate Trial Balance and P&L reports
6. Use Bank Reconciliation for account verification

## Support

For issues or questions, check the error messages in:
- Browser console (F12)
- Terminal output
- MongoDB connection logs
\`\`\`

```json file="" isHidden
