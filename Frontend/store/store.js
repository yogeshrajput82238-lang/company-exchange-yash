// store/store.js
import { configureStore } from "@reduxjs/toolkit";
import findPlaceReducer from "../features/hero/findPlaceSlice"; // <-- note ../

export const store = configureStore({
  reducer: {
    hero: findPlaceReducer,
  },
});

export default store;
