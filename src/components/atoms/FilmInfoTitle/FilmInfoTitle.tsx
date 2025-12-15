import { Typography } from "@mui/material";

export const FilmInfoTitle = ({ film }: any) => {
  return (
    <Typography sx={{ color: "#FFF", fontSize: "20px" }}>{film}</Typography>
  );
};
