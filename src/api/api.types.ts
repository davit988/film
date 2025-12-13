import type { IFilm, IGenre } from "../shared/types";

interface IGetGenresResponseType {
    genres : Array<IGenre>
}

interface IGetFilmLists {
    page : number
    results : Array<IFilm>
    total_pages : number
    total_results : number
}

export type {IGetGenresResponseType,IGetFilmLists}