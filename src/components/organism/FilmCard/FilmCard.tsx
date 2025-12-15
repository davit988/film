import Card from "@mui/material/Card";
import { FilmCardArea } from "../../molecules/FilmCardArea/FilmCardArea";

const imgUrl = "https://image.tmdb.org/t/p/w200/";

export function FilmCard({ film }: any) {
  interface IFilmsType {
    id: number;
    title: string;
    img: string;
  }

  const films: IFilmsType = {
    id: film.id,
    title: film.title,
    img: imgUrl + film.poster_path,
  };

  return (
    <Card sx={{ width: 345, height: 600, background: "#030031ff" }}>
      <FilmCardArea films={films} />
    </Card>
  );
}
