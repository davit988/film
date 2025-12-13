import { configureStore } from "@reduxjs/toolkit";
import genreSlice from "./slices/genresSlice";
import filmsSlice from "./slices/filmsSlice"


const store = configureStore({
    reducer : {
       genresData :  genreSlice,
       filmsData : filmsSlice
    }
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


export default store