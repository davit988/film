import { Box, Typography } from "@mui/material";

import { FilmInfoTitle } from "../../atoms/FilmInfoTitle/FilmInfoTitle";

export const FilmInfo = ({ film }: any) => {
  return (
    <>
      <Box>
        <Box
          sx={{
            mt: "20px",
            display: "flex",
            justifyContent: "center",
            alignItems: "start",
            flexDirection: "column",
            gap: " 20px",
          }}
        >
          <FilmInfoTitle
            film={"Origin Country" + " - " + film.origin_country}
          />
          <FilmInfoTitle
            film={"Original language" + " - " + film.original_language}
          />
          <FilmInfoTitle film={"Release date" + " - " + film.release_date} />
          <FilmInfoTitle film={"Budget" + " - " + film.budget} />{" "}
          <FilmInfoTitle film={"Runtime" + " - " + film.runtime} />{" "}
          <FilmInfoTitle film={"Popularity" + " - " + film.popularity} />
        </Box>
      </Box>
    </>
  );
};
