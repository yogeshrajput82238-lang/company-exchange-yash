import { createSlice } from "@reduxjs/toolkit";

const heroSlice = createSlice({
  name: "hero",
  initialState: {
    tabs: [],
    currentTab: null,
  },
  reducers: {
    setTabs: (state, action) => {
      state.tabs = action.payload;
    },
    setCurrentTab: (state, action) => {
      state.currentTab = action.payload;
    },
  },
});

export const { setTabs, setCurrentTab } = heroSlice.actions;
export default heroSlice.reducer;
