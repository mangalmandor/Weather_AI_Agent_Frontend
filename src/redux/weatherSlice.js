import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { weatherAgentApi } from '../services/api';

// Thunk for GET /weather/{city}
export const fetchWeatherData = createAsyncThunk(
    'weather/fetchWeatherData',
    async (city, { rejectWithValue }) => {
        try {
            return await weatherAgentApi.getWeatherByCity(city);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const weatherSlice = createSlice({
    name: 'weather',
    initialState: {
        currentWeather: null,
        isLoading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeatherData.pending, (state) => { state.isLoading = true; })
            .addCase(fetchWeatherData.fulfilled, (state, action) => {
                state.isLoading = false;
                // Store the city weather data globally
                state.currentWeather = action.payload;
            })
            .addCase(fetchWeatherData.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    }
});

export default weatherSlice.reducer;