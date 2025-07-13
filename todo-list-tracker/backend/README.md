# To-Do List Tracker Backend

## Overview
This is the backend for the To-Do List Tracker application, built using Node.js, Express, and MongoDB. It provides a RESTful API for user authentication and task management.

## Features
- User authentication with JWT
- Task management (create, read, update, delete)
- Middleware for protecting routes
- MongoDB for data storage

## Getting Started

### Prerequisites
- Node.js
- MongoDB

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the backend directory:
   ```
   cd todo-list-tracker/backend
   ```
3. Install dependencies:
   ```
   npm install
   ```

### Configuration
1. Create a `.env` file in the backend directory and add the following variables:
   ```
   MONGODB_URI=<your_mongodb_connection_string>
   JWT_SECRET=<your_jwt_secret>
   PORT=5000
   ```

### Running the Application
To start the server, run:
```
npm start
```
The server will run on `http://localhost:5000`.

### API Endpoints
- **Authentication**
  - `POST /api/auth/register` - Register a new user
  - `POST /api/auth/login` - Login an existing user

- **Tasks**
  - `GET /api/tasks` - Get all tasks
  - `POST /api/tasks` - Create a new task
  - `PUT /api/tasks/:id` - Update a task
  - `DELETE /api/tasks/:id` - Delete a task

## License
This project is licensed under the MIT License.