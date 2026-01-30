import { configureStore } from "@reduxjs/toolkit";
import { searchReducer } from "../components/SearchForm/SearchSlice";
import { movieReducer } from "../containers/MovieDetail/MovieDetailSlice";

export const store = configureStore({
  reducer: {
    searchParams: searchReducer,
    movieData: movieReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
