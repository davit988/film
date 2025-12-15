import { useEffect, useState } from "react";
import { getGenresThunk } from "../../../store/slices/genresSlice";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { changetext } from "../../../store/slices/filmsSlice";

import { AppBar, Box, Toolbar, Container, Button } from "@mui/material";

import AdbIcon from "@mui/icons-material/Adb";
import { HeaderLeft } from "../../molecules/HeaderLeft/HeaderLeft";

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
      <Container maxWidth="xl">
        <AppBar position="sticky" sx={{ background: "transparent" }}>
          <Toolbar disableGutters>
            <Box
              sx={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "5px 30px",
                background: "#0d0133ff",
                borderRadius: "15px",
                border: "2px solid #3c0068ff",
                boxShadow: "0 10px 19px #d900fb2e",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <AdbIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} />
                <HeaderLeft />
              </Box>
              <Box sx={{ flexGrow: 0 }}>
                <input
                  style={{
                    padding: "5px 7px",
                    borderRadius: "15px",
                  }}
                  value={searchText}
                  onChange={(e) => dispatch(changetext(e.target.value))}
                />
              </Box>
            </Box>
          </Toolbar>{" "}
        </AppBar>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            padding: "15px",
          }}
        >
          {genres.map((gener) => {
            return <Button>{gener.name}</Button>;
          })}
        </Box>
      </Container>
    </>
  );
}
