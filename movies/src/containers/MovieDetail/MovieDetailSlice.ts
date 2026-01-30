import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosAPI from "../../axiosAPI";
import type { RootState } from "../../app/store";

export interface MovieState {
  name: string;
  summary: string;
  image: string;
  loading: boolean;
  error: boolean;
}

const initialState: MovieState = {
  name: "",
  summary: "",
  image: "",
  loading: false,
  error: false,
};

export const fetchMovieDetail = createAsyncThunk<Movie, string>(
  "todos/fetchTodos",
  async (query) => {
    const res = await axiosAPI.get<MovieApi>(`/shows/${query}`);
    const data = res.data;
    return {name: data.name, image: data.image.original, summary: data.summary};
  },
);

export const movieSlice = createSlice({
  name: "movieDetail",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(fetchMovieDetail.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchMovieDetail.fulfilled, (state, action) => {
      state.name = action.payload.name;
      state.summary = action.payload.summary;
      state.image = action.payload.image;
      state.loading = false;
    });
    builder.addCase(fetchMovieDetail.rejected, (state) => {
      state.loading = false;
      state.error = true;
    });
  },
});

export const movieValues = (state: RootState) => state.movieData;
export const loading = (state: RootState) => state.movieData.loading;

export const { } = movieSlice.actions;
export const movieReducer = movieSlice.reducer;
