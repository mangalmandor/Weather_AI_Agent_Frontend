import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { weatherAgentApi } from '../services/api';

// 1. Thunk to send a user query to POST /chat
export const fetchAgentResponse = createAsyncThunk(
    'chat/fetchAgentResponse',
    async (chatPayload, { rejectWithValue }) => {
        try {
            // chatPayload looks like: { session_id: "...", message: "..." }
            const data = await weatherAgentApi.sendMessage(chatPayload);
            return data.response;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// 2. Thunk to load past conversations from GET /history/{session_id}
export const fetchChatHistory = createAsyncThunk(
    'chat/fetchChatHistory',
    async (sessionId, { rejectWithValue }) => {
        try {
            return await weatherAgentApi.getChatHistory(sessionId);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// 3. Thunk to load the list of all sessions for the sidebar from GET /sessions
export const fetchSessionLog = createAsyncThunk(
    'chat/fetchSessionLog',
    async (_, { rejectWithValue }) => {
        try {
            const data = await weatherAgentApi.getAllSessions();
            return data.sessions;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const removeSessionLog = createAsyncThunk(
    'chat/removeSessionLog',
    async (sessionId, { rejectWithValue }) => {
        try {
            await weatherAgentApi.deleteSession(sessionId);
            return sessionId; // Return the ID so we can filter it out of the UI
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const initialState = {
    messages: [
        {
            id: 1,
            role: 'agent',
            text: "Hii, I'm your weather assistant Alaska. How may I help you today?",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ],
    sessionLogs: [],
    sessionId: crypto.randomUUID(), // Generates an ID on initial load
    isProcessing: false,
    error: null,
};

const chatSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {
        addUserMessage: (state, action) => {
            state.messages.push({
                id: Date.now(),
                role: 'user',
                text: action.payload,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            });
        },
        clearChat: (state) => {
            state.messages = [initialState.messages[0]];
            state.error = null;
        },
        // Generates a fresh UUID and resets the chat window
        startNewSession: (state) => {
            state.sessionId = crypto.randomUUID();
            state.messages = [initialState.messages[0]];
            state.error = null;
        },
        // Sets a clicked sidebar session as the active session
        loadSession: (state, action) => {
            state.sessionId = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            // --- Handle Chat Stream ---
            .addCase(fetchAgentResponse.pending, (state) => {
                state.isProcessing = true;
                state.error = null;
            })
            .addCase(fetchAgentResponse.fulfilled, (state, action) => {
                state.isProcessing = false;
                state.messages.push({
                    id: Date.now(),
                    role: 'agent',
                    text: action.payload,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                });
            })
            .addCase(fetchAgentResponse.rejected, (state, action) => {
                state.isProcessing = false;
                state.error = action.payload;
                state.messages.push({
                    id: Date.now(),
                    role: 'agent',
                    text: "Oops! Couldn't reach the server.",
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                });
            })

            // --- Handle Loading Specific Chat Messages ---
            .addCase(fetchChatHistory.fulfilled, (state, action) => {
                // If the backend returns an array of messages, display them.
                // Otherwise, fallback to the initial greeting.
                if (action.payload.messages && action.payload.messages.length > 0) {
                    state.messages = action.payload.messages;
                } else {
                    state.messages = [initialState.messages[0]];
                }
            })

            .addCase(removeSessionLog.fulfilled, (state, action) => {
                // Instantly remove the deleted session from the sidebar array
                state.sessionLogs = state.sessionLogs.filter(log => log.id !== action.payload);

                // Bonus: If the user deletes the exact session they are currently looking at, 
                // clear the chat screen so they aren't looking at a ghost session.
                if (state.sessionId === action.payload) {
                    state.sessionId = crypto.randomUUID();
                    state.messages = [initialState.messages[0]];
                }
            })

            // --- Handle Loading Sidebar Session Logs ---
            .addCase(fetchSessionLog.fulfilled, (state, action) => {
                state.sessionLogs = action.payload || [];
            })
            .addCase(fetchSessionLog.rejected, (state, action) => {
                state.error = action.payload;
                console.error("Failed to load session logs:", action.payload);
            });
    }
});

// Export the newly added reducers
export const {
    addUserMessage,
    clearChat,
    startNewSession,
    loadSession
} = chatSlice.actions;

export default chatSlice.reducer;