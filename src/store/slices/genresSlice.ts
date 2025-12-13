import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { filmsAPI } from "../../api/api";
import type { IGenre } from "../../shared/types";

export const getGenresThunk = createAsyncThunk<Array<IGenre>>(
  "getGenresThunk",
  async () => {
    let response = await filmsAPI.getGeneres();
    return response.data.genres;
  }
);

interface IGenresStateType {
  genres: Array<IGenre>;
  isPending: boolean;
}

const initialState: IGenresStateType = {
  genres: [],
  isPending: false,
};

const genreSlice = createSlice({
  name: "genreSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getGenresThunk.pending, (state, action) => {
      state.isPending = true;
    });
    builder.addCase(
      getGenresThunk.fulfilled,
      (state, action: PayloadAction<Array<IGenre>>) => {
        state.isPending = false;
        state.genres = action.payload;
      }
    );
  },
});

export default genreSlice.reducer;
