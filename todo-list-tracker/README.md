# To-Do List Tracker

## Overview
The To-Do List Tracker is a full-stack web application that allows users to manage their tasks efficiently. Built with React and TailwindCSS for the frontend, and Node.js with Express for the backend, this application provides a modern and responsive design. User authentication is handled using JWT, ensuring secure access to task management features.

## Features
- User authentication (registration and login)
- Create, read, update, and delete tasks
- Task filtering and sorting
- Responsive design using TailwindCSS
- JWT-based authentication for secure access

## Technologies Used
- **Frontend**: React, TailwindCSS
- **Backend**: Node.js, Express
- **Database**: MongoDB, Mongoose
- **Authentication**: JSON Web Tokens (JWT)

## Project Structure
```
todo-list-tracker
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── utils
│   │   └── app.js
│   ├── package.json
│   └── README.md
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── hooks
│   │   ├── utils
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Getting Started

### Prerequisites
- Node.js
- MongoDB
- npm or yarn

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd todo-list-tracker
   ```

2. Set up the backend:
   - Navigate to the backend directory:
     ```
     cd backend
     ```
   - Install dependencies:
     ```
     npm install
     ```
   - Create a `.env` file for environment variables (e.g., MongoDB URI, JWT secret).
   - Start the backend server:
     ```
     npm start
     ```

3. Set up the frontend:
   - Navigate to the frontend directory:
     ```
     cd ../frontend
     ```
   - Install dependencies:
     ```
     npm install
     ```
   - Start the frontend development server:
     ```
     npm start
     ```

### Usage
- Register a new user or log in to access the task management features.
- Create, update, delete, and view tasks in your dashboard.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License
This project is licensed under the MIT License.