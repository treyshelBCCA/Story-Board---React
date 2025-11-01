import { useState, useEffect } from 'react';
import './Board.css';

function BoardMembersModal({ board, allUsers, onSubmit, onCancel }) {
    const [selectedUsers, setSelectedUsers] = useState(board.members || []);
    const [availableUsers, setAvailableUsers] = useState([]);

    useEffect(() => {
        // Filter out users who are already selected
        const available = allUsers.filter(user => !selectedUsers.includes(user.id));
        setAvailableUsers(available);
    }, [allUsers, selectedUsers]);

    const handleToggleUser = (userId) => {
        if (selectedUsers.includes(userId)) {
            setSelectedUsers(selectedUsers.filter(id => id !== userId));
        } else {
            setSelectedUsers([...selectedUsers, userId]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(selectedUsers);
    };

    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal-content board-members-modal" onClick={(e) => e.stopPropagation()}>
                <h2>Manage Board Members</h2>
                <p className="board-members-subtitle">Board: {board.name}</p>
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Current Members</label>
                        <div className="members-list">
                            {allUsers
                                .filter(user => selectedUsers.includes(user.id))
                                .map(user => (
                                    <div key={user.id} className="member-item current">
                                        <span>{user.username} {user.id === board.creatorId && '👑'}</span>
                                        {user.id !== board.creatorId && (
                                            <button
                                                type="button"
                                                className="btn-remove-member"
                                                onClick={() => handleToggleUser(user.id)}
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>
                                ))}
                        </div>
                    </div>

                    {availableUsers.length > 0 && (
                        <div className="form-group">
                            <label>Add Members</label>
                            <div className="members-list">
                                {availableUsers.map(user => (
                                    <div key={user.id} className="member-item available">
                                        <span>{user.username}</span>
                                        <button
                                            type="button"
                                            className="btn-add-member"
                                            onClick={() => handleToggleUser(user.id)}
                                        >
                                            Add
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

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

export default BoardMembersModal;
