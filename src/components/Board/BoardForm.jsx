import { useState } from 'react';
import './Board.css';

function BoardForm({ onSubmit, onCancel }) {
    const [boardName, setBoardName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (boardName.trim()) {
            onSubmit(boardName.trim());
            setBoardName('');
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Create New Board</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Board Name</label>
                        <input
                            type="text"
                            value={boardName}
                            onChange={(e) => setBoardName(e.target.value)}
                            placeholder="Enter board name"
                            autoFocus
                            required
                        />
                    </div>
                    <div className="modal-actions">
                        <button type="button" className="btn-secondary" onClick={onCancel}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary">
                            Create Board
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default BoardForm;
