import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  colorMode: 'dark',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleColorMode: (state) => {
      state.colorMode = state.colorMode === 'dark' ? 'light' : 'dark';
    },
    setColorMode: (state, action) => {
      state.colorMode = action.payload;
    },
  },
});

export const { toggleColorMode, setColorMode } = themeSlice.actions;

export default themeSlice.reducer;
