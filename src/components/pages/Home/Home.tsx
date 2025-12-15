import { useEffect } from "react";
import { chanePage, getFilmListThunk } from "../../../store/slices/filmsSlice";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";

import { FilmCard } from "../../organism/FilmCard/FilmCard";
import { Box, Container, Pagination } from "@mui/material";
import "./Home.css";

export const Home = () => {
  const { films, page, filmsCount } = useAppSelector(
    (state) => state.filmsData
  );
  const dispatch = useAppDispatch();

  const pagCount = Math.round(filmsCount / 20);

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(getFilmListThunk(page));
  }, [page]);

  return (
    <Box>
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            gap: "30px",
            padding: "50px 0",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            {films.map((film) => {
              return <FilmCard film={film} />;
            })}
          </Box>

          <Pagination
            count={pagCount}
            color="secondary"
            defaultPage={page}
            onChange={(e, page) => dispatch(chanePage(page))}
          />
        </Box>
      </Container>
    </Box>
  );
};
