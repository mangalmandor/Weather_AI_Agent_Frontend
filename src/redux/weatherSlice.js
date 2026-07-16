import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { weatherAgentApi } from '../services/api';

// Renamed this to fetchWeatherData to match your LiveWeather.jsx import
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
        // Read from localStorage on startup so it survives reloads
        currentWeather: JSON.parse(localStorage.getItem('cached_weather')) || null,
        isSearching: false,
        error: null
    },
    reducers: {
        clearWeather: (state) => {
            state.currentWeather = null;
            localStorage.removeItem('cached_weather');
        }
    },
    extraReducers: (builder) => {
        builder
            // Updated to use the correct fetchWeatherData thunk
            .addCase(fetchWeatherData.pending, (state) => {
                state.isSearching = true;
                state.error = null;
            })
            .addCase(fetchWeatherData.fulfilled, (state, action) => {
                state.isSearching = false;
                state.currentWeather = action.payload;

                // Save the successful response to localStorage
                localStorage.setItem('cached_weather', JSON.stringify(action.payload));
            })
            .addCase(fetchWeatherData.rejected, (state, action) => {
                state.isSearching = false;
                state.error = action.payload;
            });
    }
});

export const { clearWeather } = weatherSlice.actions;
export default weatherSlice.reducer;