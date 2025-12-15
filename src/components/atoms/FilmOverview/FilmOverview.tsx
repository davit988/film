import { Box, Typography } from "@mui/material";

export const FilmOverview = ({ film }: any) => {
  return (
    <Box>
      <Typography sx={{ color: "#fff", fontSize: "20px" }}>{film}</Typography>
    </Box>
  );
};
