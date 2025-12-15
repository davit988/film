import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { getOneFilmThunk } from "../../../store/slices/oneFilmSlice";
import { useParams } from "react-router-dom";
import type { IOneFilm } from "../../../shared/types";
import { Box, Container, Typography } from "@mui/material";
import { FilmInfo } from "../../molecules/FilmInfo/FilmInfo";
import { FilmInfoLeft } from "../../molecules/FilmInfoLeft/FilmInfoLeft";
import { FilmInfoBack } from "../../molecules/FilmInfoBack/FilmInfoBack";

export const AboutFilm = () => {
  const { id }: any = useParams();
  const { film } = useAppSelector((state) => state.oneFilmData);
  const ar: any = [];
  ar.push(film);

  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getOneFilmThunk(id));
  }, []);
  return (
    <>
      {ar.map((film: IOneFilm) => {
        return (
          <Box>
            <Container maxWidth="xl">
              <Typography variant="h3" color="#fff">
                {film.title}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  alignItems: "flex-start",
                  gap: "25px",
                }}
              >
                <FilmInfoLeft film={film} />
                <FilmInfo film={film} />
              </Box>
              <FilmInfoBack film={film} />
            </Container>
          </Box>
        );
      })}
    </>
  );
};
