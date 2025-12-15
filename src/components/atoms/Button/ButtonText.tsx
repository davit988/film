import { Button } from "@mui/material";

export const ButtonText = ({ page }: any) => {
  return (
    <Button key={page} sx={{ my: 2, color: "white", display: "block" }}>
      {page}
    </Button>
  );
};
