import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { filmsAPI } from "../../api/api";
import type { IOneFilm } from "../../shared/types";

export const getOneFilmThunk = createAsyncThunk<IOneFilm, number>(
  "getOneFilmThunk",
  async (id) => {
    let response = await filmsAPI.getOneFilm(id);
    return response.data;
  }
);

const initialState: any = {
  film: [],
};
const oneFilmSlice = createSlice({
  name: "oneFilmSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getOneFilmThunk.fulfilled, (state, action: any) => {
      state.film = action.payload;
    });
  },
});

export default oneFilmSlice.reducer;
