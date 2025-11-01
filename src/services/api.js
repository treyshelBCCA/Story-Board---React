import axios from 'axios';
import bcrypt from 'bcryptjs';

const BASE_URL = 'https://unit-4-project-app-24d5eea30b23.herokuapp.com';
const TEAM_ID = 4;
const ADMIN_USERNAME = 'admin';

// Get all records (users, boards, or tasks depending on context)
export const getAllData = async () => {
    const response = await axios.get(`${BASE_URL}/get/all?teamId=${TEAM_ID}`);
    return response.data;
};

// Get specific record by ID
export const getDataById = async (recordId) => {
    const response = await axios.get(`${BASE_URL}/get/data?teamId=${TEAM_ID}&recordId=${recordId}`);
    return response.data;
};

// Create a new record
export const createData = async (data) => {
    const response = await axios.post(`${BASE_URL}/post/data`, {
        team: TEAM_ID,
        body: data
    });
    return response.data;
};

// Update a specific record
export const updateData = async (recordId, updatedData) => {
    const response = await axios.post(`${BASE_URL}/update/data?teamId=${TEAM_ID}&recordId=${recordId}`, updatedData);
    return response.data;
};

// Delete a specific record
export const deleteData = async (recordId) => {
    const response = await axios.post(`${BASE_URL}/delete/data`, {
        id: recordId,
        team: TEAM_ID
    });
    return response.data;
};

// Authentication helpers
export const checkUsernameExists = async (username) => {
    const response = await getAllData();
    const users = response.response
        .map(record => ({
            id: record.id,
            ...record.data_json
        }))
        .filter(record => record.type === 'user');

    return users.some(u => u.username === username);
};

export const signup = async (username, password) => {
    // Check if username already exists
    const exists = await checkUsernameExists(username);
    if (exists) {
        throw new Error('Username already exists');
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    return await createData({
        type: 'user',
        username,
        password: hashedPassword,
        isAdmin: username === ADMIN_USERNAME,
        createdAt: new Date().toISOString()
    });
};

export const login = async (username, password) => {
    const response = await getAllData();
    const users = response.response
        .map(record => ({
            id: record.id,
            ...record.data_json
        }))
        .filter(record => record.type === 'user');

    const user = users.find(u => u.username === username);
    if (!user) return null;

    // Compare hashed password
    const isValidPassword = await bcrypt.compare(password, user.password);
    return isValidPassword ? user : null;
};

// Board operations
export const getAllBoards = async () => {
    const response = await getAllData();
    return response.response
        .map(record => ({
            id: record.id,
            ...record.data_json
        }))
        .filter(record => record.type === 'board');
};

export const createBoard = async (name, creatorId) => {
    return await createData({
        type: 'board',
        name,
        creatorId,
        members: [creatorId],
        createdAt: new Date().toISOString()
    });
};

export const updateBoard = async (boardId, updatedBoard) => {
    return await updateData(boardId, updatedBoard);
};

export const deleteBoard = async (boardId) => {
    return await deleteData(boardId);
};

// Task operations
export const getAllTasks = async () => {
    const response = await getAllData();
    return response.response
        .map(record => ({
            id: record.id,
            ...record.data_json
        }))
        .filter(record => record.type === 'task');
};

export const createTask = async (boardId, title, description, lane = 'todo', estimatedDoneDate = null) => {
    return await createData({
        type: 'task',
        boardId,
        title,
        description,
        lane,
        estimatedDoneDate,
        createdAt: new Date().toISOString()
    });
};

// Add members to a board (admin only)
export const addMembersToBoard = async (boardId, memberIds) => {
    try {
        const response = await getDataById(boardId);

        // API returns {response: [records]} - get first record
        if (!response || !response.response || !Array.isArray(response.response) || response.response.length === 0) {
            console.error('Invalid response structure:', response);
            throw new Error('Failed to fetch board data');
        }

        const boardRecord = response.response[0];
        const board = boardRecord.data_json;

        // Ensure board has all required fields
        if (!board || !board.type || !board.name || !board.creatorId) {
            console.error('Board missing required fields:', board);
            throw new Error('Board data is incomplete');
        }

        // Create updated board with all existing properties plus new members
        const updatedBoard = {
            type: board.type,
            name: board.name,
            creatorId: board.creatorId,
            createdAt: board.createdAt,
            members: memberIds // memberIds already includes all selected members
        };

        return await updateData(boardId, updatedBoard);
    } catch (error) {
        console.error('Error in addMembersToBoard:', error);
        throw error;
    }
};

export const getAllUsers = async () => {
    const response = await getAllData();
    return response.response
        .map(record => ({
            id: record.id,
            ...record.data_json
        }))
        .filter(record => record.type === 'user')
        .map(user => ({
            id: user.id,
            username: user.username,
            isAdmin: user.isAdmin || false
        }));
};

export const updateTask = async (taskId, updatedTask) => {
    return await updateData(taskId, updatedTask);
};

export const deleteTask = async (taskId) => {
    return await deleteData(taskId);
};
