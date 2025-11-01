import './Task.css';

function TaskCard({ task, onDelete, onClick, canEdit }) {
    const handleDelete = (e) => {
        e.stopPropagation();
        if (window.confirm(`Delete "${task.title}"?`)) {
            onDelete(task.id);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    return (
        <div className="task-card" onClick={onClick}>
            <div className="task-header">
                <h4>{task.title}</h4>
                {canEdit && (
                    <button 
                        className="btn-delete-task" 
                        onClick={handleDelete}
                        title="Delete task"
                    >
                        ×
                    </button>
                )}
            </div>
            {task.description && (
                <p className="task-description">{task.description}</p>
            )}
            {task.estimatedDoneDate && (
                <div className="task-date">
                    📅 Due: {formatDate(task.estimatedDoneDate)}
                </div>
            )}
        </div>
    );
}

export default TaskCard;
