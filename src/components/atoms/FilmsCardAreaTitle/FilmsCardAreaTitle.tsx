import { Typography } from "@mui/material";

export const FilmsCardAreaTitle = ({ films }: any) => {
  return (
    <Typography
      gutterBottom
      variant="h5"
      component="div"
      sx={{ color: "#fff" }}
    >
      {films}
    </Typography>
  );
};
