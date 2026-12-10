import { configureStore } from '@reduxjs/toolkit';
import locationsReducer from './locationsSlice.js';

export const store = configureStore({
    reducer: {
        locations: locationsReducer,
    },
});
