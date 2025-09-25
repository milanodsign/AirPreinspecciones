import { configureStore, applyMiddleware } from '@reduxjs/toolkit';
import initSlice from './slices/initSlices';
import authSlices from './slices/authSlices';

export const store = configureStore({
  reducer: {
    init: initSlice,
    auth: authSlices,
  },
});
