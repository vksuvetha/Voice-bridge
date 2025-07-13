import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onDelete, onToggle, onEdit }) => {
    if (!tasks || tasks.length === 0) {
        return <div className="text-gray-500 animate-fade-in">No tasks found.</div>;
    }

    return (
        <div className="task-list space-y-2">
            {tasks.map(task => (
                <TaskItem
                    key={task._id}
                    task={task}
                    onDelete={onDelete}
                    onToggle={onToggle}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
};

export default TaskList;