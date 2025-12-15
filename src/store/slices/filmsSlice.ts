import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { filmsAPI } from "../../api/api";
import type { IFilm } from "../../shared/types";

export const getFilmListThunk = createAsyncThunk<
  IGetFilmListsReturnType,
  number
>("getFilmListThunk", async (page) => {
  const response = await filmsAPI.getFilmLists(page);
  return response.data;
});

interface IGetFilmListsReturnType {
  page: number;
  results: Array<IFilm>;
  total_pages: number;
  total_results: number;
}

interface IFilmsStateType {
  films: Array<IFilm>;
  page: number;
  searchText: string;
  filmsCount: number;
}

const initialState: IFilmsStateType = {
  films: [],
  page: 1,
  searchText: "",
  filmsCount: 0,
};

const filmsSlice = createSlice({
  name: "filmsSlice",
  initialState,
  reducers: {
    chanePage(state, action) {
      state.page = action.payload;
    },
    changetext(state, action) {
      state.searchText = action.payload;
    },
  },
  extraReducers(builder) {
    builder.addCase(getFilmListThunk.fulfilled, (state, action) => {
      state.films = action.payload.results;
      state.filmsCount = action.payload.total_results;
    });
  },
});

export const { chanePage, changetext } = filmsSlice.actions;
export default filmsSlice.reducer;
