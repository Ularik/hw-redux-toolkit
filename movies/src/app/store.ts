import { configureStore } from "@reduxjs/toolkit";
import { searchReducer } from "../components/SearchForm/SearchSlice";

export const store = configureStore({
  reducer: {
    searchParams: searchReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
