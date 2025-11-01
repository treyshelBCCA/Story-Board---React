import { useState, useEffect } from 'react';
import TaskLane from '../Task/TaskLane';
import TaskForm from '../Task/TaskForm';
import TaskEditModal from '../Task/TaskEditModal';
import './Board.css';

function Board({ board, tasks, currentUser, onUpdateTask, onDeleteTask, onCreateTask, onBack, onDeleteBoard, ws }) {
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [selectedLane, setSelectedLane] = useState('todo');
    const [editingTask, setEditingTask] = useState(null);
    
    const isOwner = board.creatorId === currentUser.id;
    const boardTasks = tasks.filter(task => task.boardId === board.id);

    const todoTasks = boardTasks.filter(task => task.lane === 'todo');
    const doingTasks = boardTasks.filter(task => task.lane === 'doing');
    const doneTasks = boardTasks.filter(task => task.lane === 'done');

    const handleAddTask = (lane) => {
        setSelectedLane(lane);
        setShowTaskForm(true);
    };

    const handleCreateTask = async (title, description) => {
        await onCreateTask(board.id, title, description, selectedLane);
        setShowTaskForm(false);
    };

    const handleMoveTask = async (taskId, newLane) => {
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            const updatedTask = { ...task, lane: newLane };
            delete updatedTask.id;
            await onUpdateTask(taskId, updatedTask);
            
            if (ws) {
                ws.emit('taskMoved', { taskId, newLane, boardId: board.id });
            }
        }
    };

    const handleDeleteBoard = () => {
        if (window.confirm(`Are you sure you want to delete "${board.name}"? This will delete all tasks.`)) {
            onDeleteBoard(board.id);
        }
    };

    const handleEditTask = (task) => {
        setEditingTask(task);
    };

    const handleSaveTask = async (updatedTask) => {
        const taskToSave = { ...updatedTask };
        delete taskToSave.id;
        await onUpdateTask(updatedTask.id, taskToSave);
        setEditingTask(null);
    };

    useEffect(() => {
        if (ws) {
            ws.on('taskMoved', (data) => {
                if (data.boardId === board.id) {
                    window.dispatchEvent(new CustomEvent('taskUpdated'));
                }
            });
        }
    }, [ws, board.id]);

    return (
        <div className="board-container">
            <div className="board-header">
                <div className="board-header-left">
                    <button className="btn-back" onClick={onBack}>
                        ← Back
                    </button>
                    <h1>{board.name}</h1>
                </div>
                {isOwner && (
                    <button className="btn-danger" onClick={handleDeleteBoard}>
                        Delete Board
                    </button>
                )}
            </div>

            <div className="board-lanes">
                <TaskLane 
                    title="To Do" 
                    lane="todo"
                    tasks={todoTasks}
                    onAddTask={() => handleAddTask('todo')}
                    onMoveTask={handleMoveTask}
                    onDeleteTask={onDeleteTask}
                    onEditTask={handleEditTask}
                    canEdit={isOwner}
                />
                <TaskLane 
                    title="Doing" 
                    lane="doing"
                    tasks={doingTasks}
                    onAddTask={() => handleAddTask('doing')}
                    onMoveTask={handleMoveTask}
                    onDeleteTask={onDeleteTask}
                    onEditTask={handleEditTask}
                    canEdit={isOwner}
                />
                <TaskLane 
                    title="Done" 
                    lane="done"
                    tasks={doneTasks}
                    onAddTask={() => handleAddTask('done')}
                    onMoveTask={handleMoveTask}
                    onDeleteTask={onDeleteTask}
                    onEditTask={handleEditTask}
                    canEdit={isOwner}
                />
            </div>

            {showTaskForm && (
                <TaskForm 
                    onSubmit={handleCreateTask}
                    onCancel={() => setShowTaskForm(false)}
                />
            )}

            {editingTask && (
                <TaskEditModal 
                    task={editingTask}
                    onSubmit={handleSaveTask}
                    onCancel={() => setEditingTask(null)}
                />
            )}
        </div>
    );
}

export default Board;
