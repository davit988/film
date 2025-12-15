import axios from "axios";
import type { IGetFilmLists, IGetGenresResponseType } from "./api.types";

class FilmsAPI {
  #apiKey: string = "f36f23edf6e10fd2ddcf939916b1f67a";
  private axiosConfig() {
    return axios.create({
      baseURL: "https://api.themoviedb.org/3",
    });
  }

  getGeneres() {
    return this.axiosConfig().get<IGetGenresResponseType>(
      `/genre/movie/list?api_key=${this.#apiKey}&language=en-US`
    );
  }
  getFilmLists(pageCount: number) {
    return this.axiosConfig().get<IGetFilmLists>(
      `discover/movie?api_key=${this.#apiKey}&language=en-US&page=${pageCount}`
    );
  }
  getSearchFilmsList(text = "") {
    return this.axiosConfig().get<IGetFilmLists>(
      `search/movie?api_key=${this.#apiKey}&query=${text}`
    );
  }
  getOneFilm(id: number) {
    return this.axiosConfig().get(
      `/movie/${id}?api_key=${this.#apiKey}&language=en-US`
    );
  }
}

export const filmsAPI = new FilmsAPI();
