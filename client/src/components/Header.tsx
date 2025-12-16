import React from "react";
import { Box, Typography } from "@mui/material";
import Logo from "@/components/Logo";

const Header = () => {
  return (
    <header className="relative flex flex-col w-full gap-2 px-12 py-7 bg-[#FFF] border-b-4 border-[#d6d6d6] z-50">
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          boxSizing: "border-box",
        }}
      >
        <Logo />
        <Typography sx={{ marginLeft: "25px", color: "#494949" }} variant="h5">
          Generic DataGrid Component
        </Typography>
      </Box>
    </header>
  );
};

export default Header;
