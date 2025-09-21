import { configureStore } from '@reduxjs/toolkit';
import transactionReducer from './slices/transactionSlice.js';
import themeReducer from './slices/themeSlice.js';

export const store = configureStore({
  reducer: {
    transactions: transactionReducer,
    theme: themeReducer,
  },
});
