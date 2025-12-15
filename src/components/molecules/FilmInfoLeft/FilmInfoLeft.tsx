import { Box, CardMedia } from "@mui/material";
const imgUrl = "https://image.tmdb.org/t/p/w200/";

export const FilmInfoLeft = ({ film }: any) => {
  return (
    <Box>
      <CardMedia
        sx={{ height: 700, width: 400 }}
        image={imgUrl + film.poster_path}
      />
    </Box>
  );
};
