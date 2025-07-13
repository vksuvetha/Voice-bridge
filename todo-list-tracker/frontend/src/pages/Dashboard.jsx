import React, { useEffect, useState } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from '../utils/api';
import TaskForm from '../components/Task/TaskForm';
import TaskList from '../components/Task/TaskList';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingTask, setEditingTask] = useState(null);
    const [notification, setNotification] = useState('');
    const [error, setError] = useState('');

    // Fetch all tasks
    const fetchAllTasks = async () => {
        setLoading(true);
        try {
            const data = await fetchTasks();
            setTasks(data);
        } catch (error) {
            setNotification('Error fetching tasks');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllTasks();
    }, []);

    // Notification for due soon tasks
    useEffect(() => {
        const dueSoon = tasks.find(
            t =>
                t.dueDate &&
                !t.completed &&
                new Date(t.dueDate) - new Date() < 36 * 60 * 60 * 1000 &&
                new Date(t.dueDate) > new Date()
        );
        if (dueSoon) {
            setNotification(`⏰ "${dueSoon.description || dueSoon.title}" is due soon!`);
            setTimeout(() => setNotification(''), 4000);
        }
    }, [tasks]);

    // Add or update task
    const handleTaskSubmit = async (taskData) => {
        setError('');
        try {
            const payload = { ...taskData }; // Only send description, dueDate, status
            if (editingTask) {
                await updateTask(editingTask._id, payload);
                setNotification('Task updated! 🎉');
            } else {
                await createTask(payload);
                setNotification('Task created! 🚀');
            }
            setEditingTask(null);
            fetchAllTasks();
        } catch (err) {
            setError(err.response?.data?.message || 'Error saving task. Please try again.');
        }
    };

    // Delete task
    const handleDelete = async (taskId) => {
        await deleteTask(taskId);
        setNotification('Task deleted! 🗑️');
        fetchAllTasks();
    };

    // Toggle complete
    const handleToggle = async (taskId) => {
        const task = tasks.find(t => t._id === taskId);
        await updateTask(taskId, { completed: !task.completed });
        fetchAllTasks();
    };

    // Edit task
    const handleEdit = (task) => setEditingTask(task);

    // Check authentication
    const isLoggedIn = !!localStorage.getItem('token');

    if (loading) {
        return <div className="text-center animate-pulse text-pink-400">Loading your tasks...</div>;
    }

    return (
        <div className="relative">
            {/* Logout/Login Buttons */}
            <div className="absolute top-4 right-4 flex gap-2">
                {isLoggedIn ? (
                    <button
                        onClick={() => {
                            localStorage.removeItem('token');
                            window.location.href = '/login';
                        }}
                        className="bg-pink-400 text-white px-4 py-2 rounded hover:bg-pink-600 transition font-bold shadow"
                    >
                        Logout
                    </button>
                ) : (
                    <button
                        onClick={() => (window.location.href = '/login')}
                        className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-600 transition font-bold shadow"
                    >
                        Login
                    </button>
                )}
            </div>

            <h1 className="text-3xl font-bold mb-4 text-pink-400 animate-fade-in">Your Study Tasks</h1>
            {notification && (
                <div className="mb-4 p-3 rounded bg-pink-900 text-pink-200 shadow animate-bounce-in">
                    {notification}
                </div>
            )}
            {error && (
                <div className="mb-4 p-3 rounded bg-red-900 text-red-200 shadow animate-bounce-in">
                    {error}
                </div>
            )}
            <div className="mb-6">
                <TaskForm
                    task={editingTask}
                    onTaskUpdated={fetchAllTasks}
                    onSubmit={handleTaskSubmit}
                    onCancel={() => setEditingTask(null)}
                />
            </div>
            <TaskList
                tasks={tasks}
                onDelete={handleDelete}
                onToggle={handleToggle}
                onEdit={handleEdit}
            />
        </div>
    );
};

export default Dashboard;
