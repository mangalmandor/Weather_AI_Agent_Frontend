import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { weatherAgentApi } from '../services/api';

// 1. Thunk to send a user query to POST /chat
export const fetchAgentResponse = createAsyncThunk(
    'chat/fetchAgentResponse',
    async (chatPayload, { rejectWithValue }) => {
        try {
            // chatPayload looks like: { query: "User text message" }
            const data = await weatherAgentApi.sendMessage(chatPayload);
            // Assuming your Python API returns: { response: "AI text output" }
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

const initialState = {
    messages: [
        {
            id: 1,
            role: 'agent',
            text: "Hii, I'm your weather assistant Alaska. How may i help you today.",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ],
    sessionLogs: [],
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
            // alert("Are you sure? All the chats will be deleted permanently.")
            state.messages = [initialState.messages[0]];
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Handle Chat Stream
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
                    text: "Oppps! Couldn't reach to server.",
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                });
            })

            // Handle Log History
            .addCase(fetchChatHistory.fulfilled, (state, action) => {
                state.sessionLogs = action.payload.messages; // Updates your sidebar list
            });
    }
});

export const { addUserMessage, clearChat } = chatSlice.actions;
export default chatSlice.reducer;