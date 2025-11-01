import { useState } from 'react';
import TaskCard from './TaskCard';
import './Task.css';

function TaskLane({ title, lane, tasks, onAddTask, onMoveTask, onDeleteTask, onEditTask, canEdit }) {
    const [draggedOver, setDraggedOver] = useState(false);

    const handleDragStart = (e, taskId) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('taskId', taskId);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setDraggedOver(true);
    };

    const handleDragLeave = () => {
        setDraggedOver(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDraggedOver(false);
        
        const taskId = e.dataTransfer.getData('taskId');
        if (taskId) {
            onMoveTask(parseInt(taskId), lane);
        }
    };

    return (
        <div 
            className={`task-lane ${draggedOver ? 'drag-over' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <div className="lane-header">
                <h2>{title}</h2>
                <span className="task-count">{tasks.length}</span>
            </div>
            
            <button className="btn-add-task" onClick={onAddTask}>
                + Add Task
            </button>

            <div className="tasks-container">
                {tasks.map(task => (
                    <div
                        key={task.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, task.id)}
                    >
                        <TaskCard 
                            task={task} 
                            onDelete={onDeleteTask}
                            onClick={() => onEditTask(task)}
                            canEdit={canEdit}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TaskLane;
