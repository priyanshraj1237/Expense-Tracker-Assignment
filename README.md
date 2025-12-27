# Expense Sharing App

A simplified backend for expense sharing like Splitwise.

## Features

- Create users
- Create groups and add members
- Add expenses with different split types: equal, exact amount, percentage
- Track balances between users
- Settle balances

## Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose

## Setup

1. Install dependencies: `npm install`
2. Set up MongoDB and update .env with MONGO_URI
3. Run: `npm start`

## API Endpoints

### Users

- POST /api/users - Create user {name, email}
- GET /api/users/:id - Get user

### Groups

- POST /api/groups - Create group {name, members: [userIds]}
- GET /api/groups/:id - Get group
- POST /api/groups/:id/members - Add member {userId}

### Expenses

- POST /api/expenses - Add expense {description, amount, paidBy, groupId, splitType, splits}
  - splitType: 'equal' (splits auto calculated), 'exact' (splits: [{userId, amount}]), 'percentage' (splits: [{userId, percentage}])
- GET /api/expenses/:id - Get expense

### Balances

- GET /api/balances/user/:userId - Get user's balances
- POST /api/balances/settle - Settle balance {fromUser, toUser, amount}
