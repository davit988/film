import { useEffect } from "react";
import { chanePage, getFilmListThunk } from "../../../store/slices/filmsSlice";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";

import "./Home.css";
import { FilmCard } from "../../organism/FilmCard/FilmCard";
import { Box, Container } from "@mui/material";

const imgUrl = "https://image.tmdb.org/t/p/w200/";
export const Home = () => {
  const { films, page } = useAppSelector((state) => state.filmsData);

  const dispatch = useAppDispatch();

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(getFilmListThunk(page));
  }, [page]);
  // display: flex, justify-content: center,align-items: center,flex-wrap: 'wrap', gap: '20px',
  return (
    <Box>
        <Container maxWidth="xl">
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
        <button onClick={() => dispatch(chanePage())}>NextPage</button>
      </Box>
        </Container>
     
    </Box>
  );
};
