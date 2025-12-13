import { useEffect, useState } from "react";
import { getGenresThunk } from "../../../store/slices/genresSlice";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { changetext } from "../../../store/slices/filmsSlice";

import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Container,
  Button,
} from "@mui/material";

import AdbIcon from "@mui/icons-material/Adb";

const pages = ["Products", "Pricing", "Blog"];

export function Header() {
  const dispatch = useAppDispatch();
  const { genres } = useAppSelector((state) => state.genresData);
  const { searchText } = useAppSelector((state) => state.filmsData);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    dispatch(getGenresThunk());
  }, []);

  useEffect(() => {
    if (searchText.length >= 2) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }, []);

  return (
    <>
      <AppBar position="sticky">
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <AdbIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} />
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="#app-bar-with-responsive-menu"
              sx={{
                mr: 2,
                display: { xs: "none", md: "flex" },
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              Film
            </Typography>

            <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
              {pages.map((page) => (
                <Button
                  key={page}
                  sx={{ my: 2, color: "white", display: "block" }}
                >
                  {page}
                </Button>
              ))}
            </Box>
            <Box sx={{ flexGrow: 0 }}>
              <input
                value={searchText}
                onChange={(e) => dispatch(changetext(e.target.value))}
              />
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      <Box>
        {genres.map((gener) => {
          return <button>{gener.name}</button>;
        })}
      </Box>
    </>
  );
}
