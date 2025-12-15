import { Box, CardActionArea, CardContent, Typography } from "@mui/material";

import { FilmsCardImg } from "../../atoms/FilmsCardImg/FilmsCardImg";
import { FilmsCardAreaTitle } from "../../atoms/FilmsCardAreaTitle/FilmsCardAreaTitle";
import { NavLink } from "react-router-dom";

export const FilmCardArea = ({ films }: any) => {
  return (
    <>
      <Box component={NavLink} to={`/film/${films.id}`}>
        <CardActionArea>
          <FilmsCardImg films={films.img} />
          <CardContent>
            <FilmsCardAreaTitle films={films.title} />
            <Typography variant="body2" sx={{ color: "#fff" }}>
              Lizards are a widespread group of squamate reptiles, with over
            </Typography>
          </CardContent>
        </CardActionArea>
      </Box>
    </>
  );
};
