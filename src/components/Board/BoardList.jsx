import React from 'react';
import './Board.css';

function BoardList({ boards, currentUser, onSelectBoard, onCreateBoard, onManageMembers }) {
    const userBoards = boards.filter(board => 
        board.members && board.members.includes(currentUser.id)
    );

    return (
        <div className="board-list-container">
            <div className="board-list-header">
                <h1>My Boards</h1>
                <button className="btn-create" onClick={onCreateBoard}>
                    + Create Board
                </button>
            </div>
            
            {userBoards.length === 0 ? (
                <div className="empty-state">
                    <p>No boards yet. Create your first board to get started!</p>
                </div>
            ) : (
                <div className="boards-grid">
                    {userBoards.map(board => (
                        <div 
                            key={board.id} 
                            className="board-card"
                        >
                            <div onClick={() => onSelectBoard(board)}>
                                <h3>{board.name}</h3>
                                <div className="board-info">
                                    <span className="board-role">
                                        {board.creatorId === currentUser.id ? '👑 Owner' : '👤 Member'}
                                    </span>
                                    <span className="board-members">
                                        {board.members.length} {board.members.length === 1 ? 'member' : 'members'}
                                    </span>
                                </div>
                            </div>
                            {currentUser.isAdmin && (
                                <button 
                                    className="btn-manage-members"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onManageMembers(board);
                                    }}
                                >
                                    Manage Members
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default BoardList;
