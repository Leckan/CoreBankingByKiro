# Implementation Plan

- [x] 1. Set up Next.js project and database infrastructure
  - Initialize Next.js 14+ project with TypeScript and App Router
  - Configure Tailwind CSS and shadcn/ui components
  - Set up Prisma with PostgreSQL connection
  - Create initial database schema for all models (User, Customer, Account, GL, etc.)
  - Run initial Prisma migration
  - _Requirements: All requirements depend on this foundation_

- [ ] 2. Implement authentication system
  - Configure NextAuth.js with credentials provider
  - Create User model with password hashing using bcrypt
  - Implement login page and authentication flow
  - Create protected route middleware
  - _Requirements: 1.1, 1.2, 1.3, 2.1, 2.2, 2.3_

- [ ] 2.1 Write property test for authentication
  - **Property 7: Authentication correctness**
  - **Validates: Requirements 2.1, 2.3**

- [ ] 3. Implement user management module
  - Create user service with CRUD operations
  - Implement auto-generated password functionality
  - Integrate Nodemailer for sending credentials to user email
  - Create user management UI (list, create, edit)
  - Implement password change functionality with validation
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8_

- [ ] 3.1 Write property test for username uniqueness
  - **Property 1: Username uniqueness**
  - **Validates: Requirements 1.1**

- [ ] 3.2 Write property test for user data persistence
  - **Property 2: User data persistence**
  - **Validates: Requirements 1.3**

- [ ] 3.3 Write property test for password validation
  - **Property 4: Password validation on change**
  - **Validates: Requirements 1.6**

- [ ] 4. Implement GL category and account management
  - Create GL category service with CRUD operations
  - Implement GL account service with auto-code generation logic
  - Create code generation function that assigns prefixes based on main account category (1=Assets, 2=Liabilities, 3=Capital, 4=Income, 5=Expenses)
  - Create GL category management UI (list, create, edit)
  - Create GL account management UI (list, create, edit)
  - _Requirements: 9.1, 9.2, 9.3, 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9_

- [ ] 4.1 Write property test for GL code generation
  - **Property 32: GL code generation by category**
  - **Validates: Requirements 10.1, 10.2, 10.3, 10.4, 10.5, 10.6**

- [ ] 4.2 Write property test for GL account data persistence
  - **Property 33: GL account data persistence**
  - **Validates: Requirements 10.7**

- [ ] 5. Implement customer management module
  - Create customer service with CRUD operations
  - Implement customer ID generation logic
  - Create customer management UI (list, create, edit)
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [ ] 5.1 Write property test for customer ID uniqueness
  - **Property 12: Customer ID uniqueness**
  - **Validates: Requirements 4.1**

- [ ] 5.2 Write property test for customer data persistence
  - **Property 13: Customer data persistence**
  - **Validates: Requirements 4.2**

- [ ] 6. Implement account type configuration module
  - Create configuration service for savings, current, and loan account types
  - Implement configuration storage and retrieval
  - Create configuration UI for each account type
  - Implement validation function to check configuration completeness
  - _Requirements: 6.1, 6.2, 6.3, 7.1, 7.2, 7.3, 8.1, 8.2, 8.3_

- [ ] 6.1 Write property test for config completeness validation
  - **Property 24: EOD rejection on incomplete savings config**
  - **Property 26: EOD rejection on incomplete current config**
  - **Property 28: EOD rejection on incomplete loan config**
  - **Validates: Requirements 6.3, 7.3, 8.3**

- [ ] 7. Implement customer account management module
  - Create account service with CRUD operations
  - Implement account number generation logic (format based on account type and customer ID)
  - Create account management UI (list, create, edit, close)
  - Implement account closure functionality with status update
  - Implement validation to reject transactions on closed accounts
  - _Requirements: 5.1, 5.2, 5.5, 5.6, 5.7, 5.8_

- [ ] 7.1 Write property test for account number uniqueness and format
  - **Property 16: Account number uniqueness and format**
  - **Validates: Requirements 5.1**

- [ ] 7.2 Write property test for closed account transaction rejection
  - **Property 21: Closed account transaction rejection**
  - **Validates: Requirements 5.7**

- [ ] 8. Implement loan account creation with disbursement
  - Extend account service to handle loan account creation
  - Implement loan disbursement logic that updates linked account balance
  - Create loan account creation UI with fields for linked account, terms, and amount
  - Use database transaction to ensure atomicity of loan creation and disbursement
  - _Requirements: 5.3, 5.4_

- [ ] 8.1 Write property test for loan disbursement
  - **Property 18: Loan disbursement**
  - **Validates: Requirements 5.4**

- [ ] 9. Implement GL posting module
  - Create GL posting service with double-entry enforcement
  - Implement balance update logic for debit and credit accounts
  - Create GL posting UI with validation for debit = credit
  - Create GL posting list view with filters
  - Use database transactions to ensure atomicity
  - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5_

- [ ] 9.1 Write property test for double-entry enforcement
  - **Property 36: Double-entry enforcement**
  - **Validates: Requirements 11.2**

- [ ] 9.2 Write property test for GL balance updates
  - **Property 37: Debit account balance update**
  - **Property 38: Credit account balance update**
  - **Validates: Requirements 11.3, 11.4**

- [ ] 10. Implement teller management module
  - Create teller service for till account assignment
  - Implement validation to ensure till account is under CASH ASSETS category
  - Implement validation to enforce single till per user
  - Create teller management UI (assign till, view list with balances)
  - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [ ] 10.1 Write property test for till account validation
  - **Property 8: Till account category validation**
  - **Validates: Requirements 3.1**

- [ ] 10.2 Write property test for single till enforcement
  - **Property 9: Single till per user enforcement**
  - **Validates: Requirements 3.2**

- [ ] 11. Implement teller posting module
  - Create teller posting service with double-entry logic
  - Implement deposit logic (increase customer account, decrease till account)
  - Implement withdrawal logic (decrease customer account, increase till account)
  - Implement minimum balance validation
  - Create teller posting UI for deposits and withdrawals
  - Create teller posting list view
  - Use database transactions to ensure atomicity
  - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7_

- [ ] 11.1 Write property test for teller double-entry
  - **Property 40: Teller double-entry enforcement**
  - **Validates: Requirements 12.2**

- [ ] 11.2 Write property test for deposit and withdrawal balance changes
  - **Property 41: Deposit balance changes**
  - **Property 42: Withdrawal balance changes**
  - **Validates: Requirements 12.3, 12.4**

- [ ] 11.3 Write property test for minimum balance enforcement
  - **Property 43: Minimum balance enforcement**
  - **Validates: Requirements 12.5, 12.6**

- [ ] 12. Implement business day status management
  - Create business day model and service
  - Implement business status tracking (OPEN/CLOSED)
  - Create middleware to check business status before posting operations
  - Implement business open/close functions
  - _Requirements: 14.9, 14.10, 14.11_

- [ ] 12.1 Write property test for posting rejection when closed
  - **Property 52: Posting rejection when business closed**
  - **Validates: Requirements 14.9**

- [ ] 13. Implement EOD interest calculation module
  - Create interest calculation service
  - Implement savings account interest calculation (balance × rate / 365)
  - Implement current account interest calculation (balance × rate / 365)
  - Implement loan account interest calculation (balance × rate / 365)
  - Create functions to apply interest and post to GL accounts
  - _Requirements: 14.1, 14.2, 14.3, 14.4, 14.5, 14.6_

- [ ] 13.1 Write property test for interest calculations
  - **Property 48: Savings interest calculation**
  - **Property 49: Current account interest calculation**
  - **Property 50: Loan interest calculation**
  - **Validates: Requirements 14.1, 14.2, 14.3, 14.4, 14.5, 14.6**

- [ ] 14. Implement EOD COT calculation module
  - Create COT calculation service
  - Implement COT calculation for current accounts based on configured rate
  - Create function to apply COT and post to GL account
  - _Requirements: 14.7, 14.8_

- [ ] 14.1 Write property test for COT calculation
  - **Property 51: COT calculation**
  - **Validates: Requirements 14.7, 14.8**

- [ ] 15. Implement complete EOD process
  - Create EOD orchestration service
  - Implement close business function that validates config completeness
  - Integrate interest calculation for all account types
  - Integrate COT calculation for current accounts
  - Update business status to CLOSED after successful EOD
  - Implement open business function
  - Create EOD UI with status display and action buttons
  - Use database transactions to ensure atomicity
  - _Requirements: 6.2, 6.3, 7.2, 7.3, 8.2, 8.3, 14.1-14.11_

- [ ] 16. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 17. Implement financial reports module
  - Create report service for P&L, Balance Sheet, and Trial Balance
  - Implement P&L calculation (sum income and expense GL accounts)
  - Implement Balance Sheet calculation (sum asset, liability, and capital GL accounts)
  - Implement Trial Balance generation (list all GL accounts with balances)
  - Create report UI with formatted displays
  - _Requirements: 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.7, 13.8, 13.9_

- [ ] 17.1 Write property test for P&L calculation
  - **Property 45: P&L calculation correctness**
  - **Validates: Requirements 13.1, 13.2**

- [ ] 17.2 Write property test for Balance Sheet calculation
  - **Property 46: Balance sheet calculation correctness**
  - **Validates: Requirements 13.4, 13.5, 13.6**

- [ ] 17.3 Write property test for Trial Balance
  - **Property 47: Trial balance completeness and balance**
  - **Validates: Requirements 13.8, 13.9**

- [ ] 18. Implement navigation and dashboard
  - Create main navigation menu with links to all modules
  - Create dashboard with key metrics and quick actions
  - Implement role-based menu visibility
  - Add breadcrumbs for navigation context
  - _Requirements: General usability_

- [ ] 19. Implement audit logging
  - Create audit log model and service
  - Add audit logging to all financial transactions
  - Add audit logging to configuration changes
  - Create audit log viewer UI
  - _Requirements: Security and compliance_

- [ ] 20. Add data validation and error handling
  - Implement comprehensive input validation for all forms
  - Add error boundaries for React components
  - Implement consistent error response format
  - Add user-friendly error messages
  - _Requirements: All requirements benefit from proper error handling_

- [ ] 21. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
