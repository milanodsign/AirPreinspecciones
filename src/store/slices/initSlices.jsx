import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isOpenSideNav: true,
};

export const initSlice = createSlice({
  name: 'init',
  initialState,
  reducers: {
    isOpenMenu: (state) => {
      state.isOpenSideNav = !state.isOpenSideNav;
    },
  },
});

export const { isOpenMenu } = initSlice.actions;

export default initSlice.reducer;
