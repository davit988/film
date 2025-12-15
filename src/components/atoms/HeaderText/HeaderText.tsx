import { Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

export const HeaderText = () => {
  return (
    <Typography
      variant="h6"
      noWrap
      component={NavLink}
      to="/"
      href="#app-bar-with-responsive-menu"
      sx={{
        mr: 2,
        display: { xs: "none", md: "flex" },
        fontFamily: "monospace",
        fontWeight: 700,
        letterSpacing: ".3rem",
        color: "#fff",
        textDecoration: "none",
      }}
    >
      Film
    </Typography>
  );
};
