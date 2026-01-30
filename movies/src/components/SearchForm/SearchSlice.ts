import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosAPI from "../../axiosAPI";
import type { RootState } from "../../app/store";

export interface SearchParams {
  values: FilmParams[];
  currentInput: string;
  loading: boolean;
  error: boolean;
}

const initialState: SearchParams = {
  values: [],
  currentInput: '',
  loading: false,
  error: false,
};

export const fetchFilmsParams = createAsyncThunk<FilmParams[], string>("todos/fetchTodos", 
    async (query) => {
  const res = await axiosAPI.get<FilmsApi[]>(`/search/shows?q=${query}`);
  const variantsList = res.data;
  return variantsList.map((film) => ({
    id: film.show.id,
    url: film.show.url,
    name: film.show.name,
  }));
});

export const searchSlice = createSlice({
  name: "searchParams",
  initialState,
  reducers:  {
    addInput: (state, action: PayloadAction<string>) => {
      state.currentInput = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchFilmsParams.pending, (state) => {
        state.loading = true;
    });
    builder.addCase(fetchFilmsParams.fulfilled, (state, action) => {
        state.values = action.payload;
        state.loading = false;
    });
    builder.addCase(fetchFilmsParams.rejected, (state) => {
      state.loading = false;
      state.error = true;
    });
  }
});

export const filmsParams = (state: RootState) => state.searchParams?.values || [];
export const currentInput = (state: RootState) => state.searchParams.currentInput;
export const loading = (state: RootState) => state.searchParams.loading;

export const { addInput } = searchSlice.actions;
export const searchReducer = searchSlice.reducer;
