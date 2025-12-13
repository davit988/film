import {
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import React from "react";
import { FilmsCardImg } from "../../atoms/FilmsCardImg/FilmsCardImg";
import { FilmsCardAreaTitle } from "../../atoms/FilmsCardAreaTitle/FilmsCardAreaTitle";
interface IFilmsPropsType {
  title: string;
  img: string;
}

export const FilmCardArea = ({ films }: any) => {
  return (
    <>
      <CardActionArea>
        <FilmsCardImg films={films.img} />
        <CardContent>
          <FilmsCardAreaTitle films={films.title} />
          <Typography variant="body2" sx={{ color: "#fff" }}>
            Lizards are a widespread group of squamate reptiles, with over 6,000
            species, ranging across all continents except Antarctica
          </Typography>
        </CardContent>
      </CardActionArea>
    </>
  );
};
