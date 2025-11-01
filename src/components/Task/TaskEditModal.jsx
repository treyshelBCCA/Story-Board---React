import { useState } from 'react';
import './Task.css';

function TaskEditModal({ task, onSubmit, onCancel }) {
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description || '');
    const [estimatedDoneDate, setEstimatedDoneDate] = useState(task.estimatedDoneDate || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            onSubmit({
                ...task,
                title: title.trim(),
                description: description.trim(),
                estimatedDoneDate: estimatedDoneDate || null
            });
        }
    };

    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2>Edit Task</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Task Title *</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter task title"
                            autoFocus
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter task description"
                            rows="4"
                        />
                    </div>
                    <div className="form-group">
                        <label>Estimated Done Date</label>
                        <input
                            type="date"
                            value={estimatedDoneDate}
                            onChange={(e) => setEstimatedDoneDate(e.target.value)}
                        />
                    </div>
                    <div className="modal-actions">
                        <button type="button" className="btn-secondary" onClick={onCancel}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary">
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default TaskEditModal;
