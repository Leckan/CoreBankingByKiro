# Requirements Document

## Introduction

This document specifies the requirements for a Core Banking System that manages users, tellers, customers, accounts, general ledger operations, and financial reporting. The system provides comprehensive banking operations including account management, transaction processing, interest calculations, and end-of-day business processes.

## Glossary

- **System**: The Core Banking System application
- **User**: An employee of the bank who operates the system
- **Teller**: A User who has been assigned a Till Account for customer transactions
- **Customer**: An individual who holds one or more accounts with the bank
- **Customer Account**: A financial account (savings, current, or loan) owned by a Customer
- **Till Account**: A GL Account under CASH ASSETS category assigned to a Teller
- **GL Account**: General Ledger Account used for double-entry bookkeeping
- **GL Category**: A classification grouping for GL Accounts
- **Main Account Category**: Top-level classification (Assets, Liabilities, Capital, Income, Expenses)
- **EOD Process**: End of Day business closure process
- **COT**: Commission on Turnover fee
- **P&L Report**: Profit and Loss financial report
- **Trial Balance**: A report showing all GL Account balances
- **Double Entry**: Accounting principle where debit amount equals credit amount
- **Business Status**: Operational state indicating whether posting functions are allowed (Open/Closed)

## Requirements

### Requirement 1: User Management

**User Story:** As a bank administrator, I want to manage system users, so that authorized employees can access and operate the banking system.

#### Acceptance Criteria

1. WHEN an administrator creates a new User THEN the System SHALL generate a unique username and auto-generated password
2. WHEN a User is created THEN the System SHALL send the username and password to the User's email address
3. WHEN an administrator creates a new User THEN the System SHALL store the User's full name, branch, email, username, and phone number
4. WHEN an administrator edits User information THEN the System SHALL allow modification of full name, branch, email, and phone number
5. WHEN a User changes their password THEN the System SHALL require current password, new password, and new password confirmation
6. WHEN a User provides password change information THEN the System SHALL validate that the current password matches the stored password
7. WHEN a User provides password change information THEN the System SHALL validate that new password and confirmation match
8. WHEN an administrator views the User list THEN the System SHALL display full name, branch, email, and username for each User

### Requirement 2: Authentication

**User Story:** As a User, I want to log into the system securely, so that I can access banking functions.

#### Acceptance Criteria

1. WHEN a User provides username and password THEN the System SHALL authenticate the credentials against stored User records
2. WHEN authentication succeeds THEN the System SHALL grant access to the banking functions
3. WHEN authentication fails THEN the System SHALL deny access and display an error message

### Requirement 3: Teller Management

**User Story:** As a bank administrator, I want to assign Till Accounts to Users, so that Tellers can process customer transactions.

#### Acceptance Criteria

1. WHEN an administrator assigns a Till Account to a User THEN the System SHALL verify the Till Account is a GL Account under CASH ASSETS category
2. WHEN an administrator assigns a Till Account to a User THEN the System SHALL enforce that only one Till Account is assigned per User
3. WHEN an administrator assigns a Till Account THEN the System SHALL create a Teller record linking the User and Till Account
4. WHEN an administrator views the Teller list THEN the System SHALL display User information, Till Account, and Till Account balance for each Teller

### Requirement 4: Customer Management

**User Story:** As a bank employee, I want to manage customer information, so that the bank maintains accurate customer records.

#### Acceptance Criteria

1. WHEN a User creates a new Customer THEN the System SHALL generate a unique Customer ID
2. WHEN a User creates a new Customer THEN the System SHALL store the Customer's name, address, phone number, email, and gender
3. WHEN a User edits Customer information THEN the System SHALL allow modification of name, address, phone number, email, and gender
4. WHEN a User views the Customer list THEN the System SHALL display Customer name, Customer ID, email, and gender for each Customer

### Requirement 5: Customer Account Management

**User Story:** As a bank employee, I want to manage customer accounts, so that customers can conduct banking transactions.

#### Acceptance Criteria

1. WHEN a User creates a new Customer Account THEN the System SHALL generate a unique account number that depicts the account type and relates to the Customer ID
2. WHEN a User creates a new Customer Account THEN the System SHALL store the Customer, account name, branch, and account type
3. WHEN a User creates a loan account THEN the System SHALL require specification of linked account, loan terms, and loan amount requested
4. WHEN a User creates a loan account THEN the System SHALL disburse the loan amount to the linked account as part of account creation
5. WHEN a User edits a Customer Account THEN the System SHALL allow modification of account name and branch
6. WHEN a User closes a Customer Account THEN the System SHALL mark the account as closed
7. WHEN a transaction is attempted on a closed Customer Account THEN the System SHALL reject the transaction
8. WHEN a User views the Customer Account list THEN the System SHALL display account name, account number, branch, and account type for each Customer Account

### Requirement 6: Savings Account Type Configuration

**User Story:** As a bank administrator, I want to configure savings account parameters, so that the system applies correct interest rates and fees.

#### Acceptance Criteria

1. WHEN an administrator edits savings account type configuration THEN the System SHALL allow modification of credit interest rate, minimum balance, and interest expense GL Account
2. WHEN the EOD Process is initiated THEN the System SHALL verify that savings account type configuration is complete
3. WHEN savings account type configuration is incomplete THEN the System SHALL prevent the EOD Process from running

### Requirement 7: Current Account Type Configuration

**User Story:** As a bank administrator, I want to configure current account parameters, so that the system applies correct interest rates, fees, and commissions.

#### Acceptance Criteria

1. WHEN an administrator edits current account type configuration THEN the System SHALL allow modification of credit interest rate, minimum balance, interest expense GL Account, COT, and COT Income GL Account
2. WHEN the EOD Process is initiated THEN the System SHALL verify that current account type configuration is complete
3. WHEN current account type configuration is incomplete THEN the System SHALL prevent the EOD Process from running

### Requirement 8: Loan Account Type Configuration

**User Story:** As a bank administrator, I want to configure loan account parameters, so that the system applies correct interest rates.

#### Acceptance Criteria

1. WHEN an administrator edits loan account type configuration THEN the System SHALL allow modification of debit interest rate and interest income GL Account
2. WHEN the EOD Process is initiated THEN the System SHALL verify that loan account type configuration is complete
3. WHEN loan account type configuration is incomplete THEN the System SHALL prevent the EOD Process from running

### Requirement 9: GL Category Management

**User Story:** As a bank administrator, I want to manage GL Categories, so that GL Accounts are properly classified.

#### Acceptance Criteria

1. WHEN an administrator creates a new GL Category THEN the System SHALL store the GL Category name, Main Account Category, and description
2. WHEN an administrator edits a GL Category THEN the System SHALL allow modification of GL Category name and description
3. WHEN an administrator views GL Categories THEN the System SHALL display GL Category name and Main Account Category for each GL Category

### Requirement 10: GL Account Management

**User Story:** As a bank administrator, I want to manage GL Accounts, so that the system maintains a complete chart of accounts.

#### Acceptance Criteria

1. WHEN an administrator creates a new GL Account THEN the System SHALL auto-generate a code number based on Main Account Category
2. WHEN a GL Account is created under Assets category THEN the System SHALL generate a code starting with '1'
3. WHEN a GL Account is created under Liabilities category THEN the System SHALL generate a code starting with '2'
4. WHEN a GL Account is created under Capital category THEN the System SHALL generate a code starting with '3'
5. WHEN a GL Account is created under Income category THEN the System SHALL generate a code starting with '4'
6. WHEN a GL Account is created under Expenses category THEN the System SHALL generate a code starting with '5'
7. WHEN an administrator creates a new GL Account THEN the System SHALL store the GL Category, GL Account name, and branch
8. WHEN an administrator edits a GL Account THEN the System SHALL allow modification of GL Account name and branch
9. WHEN an administrator views GL Accounts THEN the System SHALL display GL Account name, GL Account code, GL Category, and branch for each GL Account

### Requirement 11: GL Posting Management

**User Story:** As a bank employee, I want to post transactions to the general ledger, so that all financial transactions are recorded.

#### Acceptance Criteria

1. WHEN a User posts a GL transaction THEN the System SHALL require GL Account to debit, debit amount, narration, GL Account to credit, credit amount, and narration
2. WHEN a User posts a GL transaction THEN the System SHALL enforce that debit amount equals credit amount
3. WHEN a GL transaction is posted THEN the System SHALL update the balance of the debit GL Account by adding the debit amount
4. WHEN a GL transaction is posted THEN the System SHALL update the balance of the credit GL Account by adding the credit amount
5. WHEN a User views GL postings THEN the System SHALL display GL Account name, GL Account code, transaction date, debit amount, credit amount, and narration for each posting

### Requirement 12: Teller Posting Management

**User Story:** As a Teller, I want to post transactions to customer accounts, so that customers can deposit and withdraw funds.

#### Acceptance Criteria

1. WHEN a Teller posts a customer transaction THEN the System SHALL require Customer Account, posting type, amount, and narration
2. WHEN a Teller posts a customer transaction THEN the System SHALL enforce double entry by updating both Customer Account and Till Account
3. WHEN a Teller posts a deposit THEN the System SHALL increase the Customer Account balance and decrease the Till Account balance
4. WHEN a Teller posts a withdrawal THEN the System SHALL decrease the Customer Account balance and increase the Till Account balance
5. WHEN a Teller posts a transaction THEN the System SHALL enforce minimum balance requirements for the Customer Account
6. WHEN minimum balance requirement is violated THEN the System SHALL reject the transaction
7. WHEN a Teller views teller postings THEN the System SHALL display customer account name, customer account number, transaction date, debit amount, credit amount, and narration for each posting

### Requirement 13: Financial Reports Management

**User Story:** As a bank manager, I want to generate financial reports, so that I can analyze the bank's financial position.

#### Acceptance Criteria

1. WHEN a User generates a P&L Report THEN the System SHALL calculate total income from GL Accounts in Income category
2. WHEN a User generates a P&L Report THEN the System SHALL calculate total expenses from GL Accounts in Expenses category
3. WHEN a User generates a P&L Report THEN the System SHALL display the report using financial institution format
4. WHEN a User generates a Balance Sheet Report THEN the System SHALL calculate total assets from GL Accounts in Assets category
5. WHEN a User generates a Balance Sheet Report THEN the System SHALL calculate total liabilities from GL Accounts in Liabilities category
6. WHEN a User generates a Balance Sheet Report THEN the System SHALL calculate total capital from GL Accounts in Capital category
7. WHEN a User generates a Balance Sheet Report THEN the System SHALL display the report with assets, liabilities, and capital sections
8. WHEN a User generates a Trial Balance THEN the System SHALL display all GL Accounts with their debit and credit balances
9. WHEN a User generates a Trial Balance THEN the System SHALL verify that total debits equal total credits

### Requirement 14: End of Day Process

**User Story:** As a bank operations manager, I want to close and open business daily, so that interest and fees are calculated and posting controls are enforced.

#### Acceptance Criteria

1. WHEN the EOD Process closes business THEN the System SHALL calculate interest for all savings accounts using the configured credit interest rate
2. WHEN the EOD Process closes business THEN the System SHALL apply calculated interest to savings accounts and post to interest expense GL Account
3. WHEN the EOD Process closes business THEN the System SHALL calculate interest for all current accounts using the configured credit interest rate
4. WHEN the EOD Process closes business THEN the System SHALL apply calculated interest to current accounts and post to interest expense GL Account
5. WHEN the EOD Process closes business THEN the System SHALL calculate interest for all loan accounts using the configured debit interest rate
6. WHEN the EOD Process closes business THEN the System SHALL apply calculated interest to loan accounts and post to interest income GL Account
7. WHEN the EOD Process closes business THEN the System SHALL calculate COT for all current accounts using the configured COT rate
8. WHEN the EOD Process closes business THEN the System SHALL apply calculated COT to current accounts and post to COT Income GL Account
9. WHEN Business Status is Closed THEN the System SHALL reject all posting functions
10. WHEN the EOD Process opens business THEN the System SHALL set Business Status to Open
11. WHEN Business Status is Open THEN the System SHALL allow posting functions to execute
