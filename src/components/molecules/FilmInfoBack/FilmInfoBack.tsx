import { Box } from "@mui/material";
import { FilmOverview } from "../../atoms/FilmOverview/FilmOverview";
import { FilmBackImg } from "../../atoms/FilmBackImg/FilmBackImg";
const imgUrl = "https://image.tmdb.org/t/p/w200/";

export const FilmInfoBack = ({ film }: any) => {
  return (
    <>
      <Box
        sx={{
          padding: "20px 0",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <FilmOverview film={film.overview} />

        <FilmBackImg film={imgUrl + film.backdrop_path} />
      </Box>
    </>
  );
};
