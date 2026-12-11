import React from "react";
import { Box, Typography } from "@mui/material";

const Header = () => {
  return (
    <Box sx={{textAlign: "center",mb: 3, }}>
  
      <Typography variant="h3" sx={{fontWeight: "bold", }}>
        Tic Tac Toe
      </Typography>

      <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 1 }}>
        Play. Think. Win.
      </Typography>
    </Box>
  );
};

export default Header;
