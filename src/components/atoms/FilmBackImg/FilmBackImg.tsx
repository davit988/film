import { CardMedia } from "@mui/material";

export const FilmBackImg = ({ film }: any) => {
  return (
    <>
      <CardMedia sx={{ width: "100%", height: 750 }} image={film} />
    </>
  );
};
