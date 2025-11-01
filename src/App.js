import React, { useState, useEffect } from 'react';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import BoardList from './components/Board/BoardList';
import BoardForm from './components/Board/BoardForm';
import BoardMembersModal from './components/Board/BoardMembersModal';
import Board from './components/Board/Board';
import * as api from './services/api';
import { connectWebSocket } from './services/websocket';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);
  const [boards, setBoards] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [showBoardForm, setShowBoardForm] = useState(false);
  const [managingBoard, setManagingBoard] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [ws, setWs] = useState(null);

  useEffect(() => {
    // Check for saved user in localStorage
    const savedUser = localStorage.getItem('taskboard_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      fetchBoards();
      fetchTasks();
      if (currentUser.isAdmin) {
        fetchAllUsers();
      }
      
      // Setup WebSocket
      const socket = connectWebSocket();
      setWs(socket);

      // Listen for updates
      const handleTaskUpdate = () => {
        fetchTasks();
      };
      window.addEventListener('taskUpdated', handleTaskUpdate);

      return () => {
        window.removeEventListener('taskUpdated', handleTaskUpdate);
        if (socket) socket.disconnect();
      };
    }
  }, [currentUser]);

  const fetchBoards = async () => {
    try {
      const boardsData = await api.getAllBoards();
      setBoards(boardsData);
    } catch (error) {
      console.error('Error fetching boards:', error);
    }
  };

  const fetchTasks = async () => {
    try {
      const tasksData = await api.getAllTasks();
      setTasks(tasksData);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const usersData = await api.getAllUsers();
      setAllUsers(usersData);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleLogin = async (username, password) => {
    setLoading(true);
    try {
      const user = await api.login(username, password);
      if (user) {
        setCurrentUser(user);
        localStorage.setItem('taskboard_user', JSON.stringify(user));
      } else {
        throw new Error('Invalid credentials');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (username, password) => {
    setLoading(true);
    try {
      await api.signup(username, password);
      // After signup, log the user in
      const newUser = await api.login(username, password);
      if (newUser) {
        setCurrentUser(newUser);
        localStorage.setItem('taskboard_user', JSON.stringify(newUser));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('taskboard_user');
    setBoards([]);
    setTasks([]);
    setSelectedBoard(null);
  };

  const handleCreateBoard = async (name) => {
    try {
      await api.createBoard(name, currentUser.id);
      await fetchBoards();
      setShowBoardForm(false);
    } catch (error) {
      console.error('Error creating board:', error);
    }
  };

  const handleDeleteBoard = async (boardId) => {
    try {
      // Delete all tasks associated with the board
      const boardTasks = tasks.filter(task => task.boardId === boardId);
      for (const task of boardTasks) {
        await api.deleteTask(task.id);
      }
      
      // Delete the board
      await api.deleteBoard(boardId);
      await fetchBoards();
      await fetchTasks();
      setSelectedBoard(null);
    } catch (error) {
      console.error('Error deleting board:', error);
    }
  };

  const handleCreateTask = async (boardId, title, description, lane) => {
    try {
      await api.createTask(boardId, title, description, lane);
      await fetchTasks();
      
      // Broadcast update
      if (ws) {
        ws.emit('taskCreated', { boardId });
      }
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const handleUpdateTask = async (taskId, updatedTask) => {
    try {
      await api.updateTask(taskId, updatedTask);
      await fetchTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await api.deleteTask(taskId);
      await fetchTasks();
      
      // Broadcast update
      if (ws) {
        ws.emit('taskDeleted', { taskId });
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleManageMembers = (board) => {
    setManagingBoard(board);
  };

  const handleSaveBoardMembers = async (memberIds) => {
    try {
      await api.addMembersToBoard(managingBoard.id, memberIds);
      await fetchBoards();
      setManagingBoard(null);
    } catch (error) {
      console.error('Error updating board members:', error);
    }
  };

  // Render authentication screens
  if (!currentUser) {
    if (showSignup) {
      return (
        <Signup 
          onSignup={handleSignup}
          onSwitchToLogin={() => setShowSignup(false)}
        />
      );
    }
    return (
      <Login 
        onLogin={handleLogin}
        onSwitchToSignup={() => setShowSignup(true)}
      />
    );
  }

  // Render board view
  if (selectedBoard) {
    return (
      <Board 
        board={selectedBoard}
        tasks={tasks}
        currentUser={currentUser}
        onUpdateTask={handleUpdateTask}
        onDeleteTask={handleDeleteTask}
        onCreateTask={handleCreateTask}
        onBack={() => setSelectedBoard(null)}
        onDeleteBoard={handleDeleteBoard}
        ws={ws}
      />
    );
  }

  // Render board list
  return (
    <div className="App">
      <header className="app-header">
        <h1>TaskBoard</h1>
        <div className="user-info">
          <span>Welcome, {currentUser.username}!</span>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </header>
      
      <BoardList 
        boards={boards}
        currentUser={currentUser}
        onSelectBoard={setSelectedBoard}
        onCreateBoard={() => setShowBoardForm(true)}
        onManageMembers={handleManageMembers}
      />

      {showBoardForm && (
        <BoardForm 
          onSubmit={handleCreateBoard}
          onCancel={() => setShowBoardForm(false)}
        />
      )}

      {managingBoard && (
        <BoardMembersModal 
          board={managingBoard}
          allUsers={allUsers}
          onSubmit={handleSaveBoardMembers}
          onCancel={() => setManagingBoard(null)}
        />
      )}
    </div>
  );
}

export default App;
