import { configureStore } from "@reduxjs/toolkit";
import genreSlice from "./slices/genresSlice";

const store = configureStore({
    reducer : {
       genresData :  genreSlice
    }
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


export default store