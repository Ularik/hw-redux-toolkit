import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface SearchParams {
  value: string;
}

const initialState: SearchParams = {
  value: '',
};

export const searchSlice = createSlice({
  name: "searchParams",
  initialState,
  reducers: {
    addInput: (state, action: PayloadAction<string>) => {
      state.value = action.payload;
    },
  },
});


export const { addInput } = searchSlice.actions;
export const searchReducer =  searchSlice.reducer;
