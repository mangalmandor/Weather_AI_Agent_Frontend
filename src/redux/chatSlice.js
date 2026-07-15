import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { weatherAgentApi } from '../services/api';

// Thunk for POST /chat
export const fetchAgentResponse = createAsyncThunk(
    'chat/fetchAgentResponse',
    async (chatPayload, { rejectWithValue }) => {
        try {
            return await weatherAgentApi.sendMessage(chatPayload);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// Thunk for GET /history/{session_id}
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

const chatSlice = createSlice({
    name: 'chat',
    initialState: {
        messages: [],
        sessionHistory: [],
        isProcessing: false,
        error: null,
    },
    reducers: { /* standard reducers go here */ },
    extraReducers: (builder) => {
        builder
            // Handle POST /chat
            .addCase(fetchAgentResponse.pending, (state) => { state.isProcessing = true; })
            .addCase(fetchAgentResponse.fulfilled, (state, action) => {
                state.isProcessing = false;
                // Assuming backend returns { response: "text" }
                state.messages.push({ role: 'agent', text: action.payload.response });
            })
            .addCase(fetchAgentResponse.rejected, (state, action) => {
                state.isProcessing = false;
                state.error = action.payload;
            })

            // Handle GET /history/{session_id}
            .addCase(fetchChatHistory.fulfilled, (state, action) => {
                // Store the fetched history array in Redux
                state.sessionHistory = action.payload;
            });
    }
});

export default chatSlice.reducer;