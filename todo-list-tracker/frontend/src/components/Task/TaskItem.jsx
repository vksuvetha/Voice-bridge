import React from 'react';

const TaskItem = ({ task, onDelete, onToggle, onEdit }) => {
    return (
        <div
            className={`flex justify-between items-center p-4 rounded shadow transition-all duration-300 bg-gray-800 hover:bg-gray-700 animate-fade-in ${
                task.status === 'completed' ? 'opacity-60' : ''
            }`}
        >
            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    checked={task.status === 'completed' || task.completed}
                    onChange={() => onToggle(task._id)}
                    className="accent-pink-400 w-5 h-5"
                />
                <span
                    className={`text-lg ${
                        task.status === 'completed' || task.completed ? 'line-through text-pink-400' : 'text-pink-100'
                    }`}
                >
                    {task.description || task.title}
                </span>
                {task.dueDate && (
                    <span className="ml-2 text-xs text-pink-300">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                )}
            </div>
            <div className="flex gap-2">
                <button
                    onClick={() => onEdit(task)}
                    className="text-pink-300 hover:text-pink-400 transition"
                    title="Edit"
                >
                    ✏️
                </button>
                <button
                    onClick={() => onDelete(task._id)}
                    className="text-pink-400 hover:text-pink-600 transition"
                    title="Delete"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
};

export default TaskItem;