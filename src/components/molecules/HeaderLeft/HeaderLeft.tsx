import { Box } from "@mui/material";
import { HeaderText } from "../../atoms/HeaderText/HeaderText";
import { ButtonText } from "../../atoms/Button/ButtonText";

export const HeaderLeft = () => {
  const pages = ["Products", "Pricing", "Blog"];

  return (
    <Box
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <HeaderText />

      <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
        {pages.map((page) => (
          <ButtonText page={page} />
        ))}
      </Box>
    </Box>
  );
};
