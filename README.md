# Core Banking System

A comprehensive banking management system built with Next.js, TypeScript, Prisma, and PostgreSQL.

## Features

- User Management with authentication
- Customer Account Management (Savings, Current, Loan)
- General Ledger Operations
- Teller Posting System
- End-of-Day Processing (Interest & COT calculations)
- Financial Reports (P&L, Balance Sheet, Trial Balance)

## Tech Stack

- **Framework**: Next.js 14+ with TypeScript (App Router)
- **Frontend**: React with Server Components, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes / Server Actions
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js with bcrypt
- **Email**: Nodemailer
- **Testing**: Jest for unit tests, fast-check for property-based testing

## Getting Started

### Prerequisites

- Node.js 18+ (currently using v18.20.7)
- PostgreSQL database (local or cloud)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Set up your database connection in `.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/core_banking?schema=public"
```

4. Run database migrations:

```bash
npx prisma migrate dev
```

5. Generate Prisma Client:

```bash
npx prisma generate
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

### Testing

Run tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Database Schema

The system includes the following main entities:

- **Branch**: Bank branches
- **User**: System users with authentication
- **Teller**: Users assigned to till accounts
- **Customer**: Bank customers
- **CustomerAccount**: Customer accounts (Savings, Current, Loan)
- **GLCategory**: General Ledger categories
- **GLAccount**: General Ledger accounts
- **GLPosting**: GL transactions
- **TellerPosting**: Teller transactions
- **SavingsAccountConfig**: Savings account configuration
- **CurrentAccountConfig**: Current account configuration
- **LoanAccountConfig**: Loan account configuration
- **BusinessDay**: Business day status tracking

## Project Structure

```
.
├── app/                    # Next.js app directory
├── lib/                    # Utility functions and Prisma client
├── prisma/                 # Database schema and migrations
│   ├── schema.prisma      # Prisma schema definition
│   └── migrations/        # Database migrations
├── .env                   # Environment variables
├── jest.config.js         # Jest configuration
└── package.json           # Project dependencies
```

## Documentation

For detailed requirements and design documentation, see:

- [Requirements](.kiro/specs/core-banking-system/requirements.md)
- [Design](.kiro/specs/core-banking-system/design.md)
- [Tasks](.kiro/specs/core-banking-system/tasks.md)

## License

Private - All rights reserved
