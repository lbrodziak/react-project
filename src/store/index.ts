import { configureStore } from '@reduxjs/toolkit';
import cityReducer from './citySlice';

export const store = configureStore({
  reducer: {
    city: cityReducer,
  },
});

// These types help TypeScript know exactly what's in your "Brain"
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;