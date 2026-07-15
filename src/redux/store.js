import { configureStore } from '@reduxjs/toolkit';
import chatReducer from './chatSlice';
import weatherReducer from './weatherSlice'; // Import the new weather slice

export const store = configureStore({
    reducer: {
        chat: chatReducer,
        weather: weatherReducer, // Add the weather slice here
    },
});