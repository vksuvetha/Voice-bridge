import React, { useState, useEffect } from 'react';

const TaskForm = ({ task, onTaskUpdated, onSubmit, onCancel }) => {
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [status, setStatus] = useState('pending');

    useEffect(() => {
        if (task) {
            setDescription(task.description || task.title || '');
            setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : '');
            setStatus(task.status || 'pending');
        } else {
            setDescription('');
            setDueDate('');
            setStatus('pending');
        }
    }, [task]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!description) return;
        await onSubmit({ description, dueDate, status });
        setDescription('');
        setDueDate('');
        setStatus('pending');
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-gray-800 p-4 rounded shadow-md animate-fade-in"
        >
            <h2 className="text-lg font-semibold mb-4 text-pink-300">
                {task ? 'Edit Task' : 'Add a New Task'}
            </h2>
            <div className="mb-4">
                <label className="block text-sm font-medium text-pink-200">Task</label>
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    placeholder="e.g. Finish math homework"
                    className="mt-1 block w-full border border-pink-400 rounded-md p-2 bg-gray-900 text-pink-100"
                />
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium text-pink-200">Due Date</label>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="mt-1 block w-full border border-pink-400 rounded-md p-2 bg-gray-900 text-pink-100"
                />
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium text-pink-200">Status</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="mt-1 block w-full border border-pink-400 rounded-md p-2 bg-gray-900 text-pink-100"
                >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                </select>
            </div>
            <div className="flex gap-2">
                <button
                    type="submit"
                    className="bg-gradient-fun text-white px-4 py-2 rounded hover:scale-105 transition-all duration-200 font-bold"
                >
                    {task ? 'Update Task' : 'Add Task'}
                </button>
                {task && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="bg-gray-700 text-pink-200 px-4 py-2 rounded hover:bg-gray-600 transition-all duration-200"
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
};

export default TaskForm;