import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActionArea } from "@mui/material";
import { FilmCardArea } from "../../molecules/FilmCardArea/FilmCardArea";

const imgUrl = "https://image.tmdb.org/t/p/w200/";

export function FilmCard({ film }: any) {
  interface IFilmsType {
    title: string;
    img: string;
  }

  const films: IFilmsType = {
    title: film.title,
    img: imgUrl + film.poster_path,
  };
  console.log(film);

  return (
    <Card sx={{ width: 345, height: 600, background: "#000" }}>
      <FilmCardArea films={films} />
    </Card>
  );
}
