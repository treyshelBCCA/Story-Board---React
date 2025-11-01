let listeners = {};

export const connectWebSocket = () => {
    // Create a simple event system for simulating real-time updates
    // Since the base API doesn't have WebSocket support, we'll use this for local broadcasting
    return {
        on: (event, callback) => {
            if (!listeners[event]) {
                listeners[event] = [];
            }
            listeners[event].push(callback);
        },
        emit: (event, data) => {
            // Broadcast to all listeners
            if (listeners[event]) {
                listeners[event].forEach(callback => callback(data));
            }
        },
        disconnect: () => {
            listeners = {};
        }
    };
};

export const disconnectWebSocket = () => {
    listeners = {};
};

// Helper to broadcast changes locally
export const broadcastChange = (event, data) => {
    if (listeners[event]) {
        listeners[event].forEach(callback => callback(data));
    }
};
