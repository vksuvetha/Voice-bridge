const express = require('express');
const { createTask, getTasks, updateTask, deleteTask } = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware'); // <-- FIXED

const router = express.Router();

// Route to create a new task
router.post('/', authMiddleware, createTask);

// Route to get all tasks
router.get('/', authMiddleware, getTasks);

// Route to update a task by ID
router.put('/:id', authMiddleware, updateTask);

// Route to delete a task by ID
router.delete('/:id', authMiddleware, deleteTask);

module.exports = router;