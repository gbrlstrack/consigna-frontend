import React from "react";
import { Box, ToggleButton, ToggleButtonGroup, useMediaQuery, useTheme } from "@mui/material";

export default function ToggleSeletor({
  value,
  onChange,
  options = [], 
  buttonWidth = "147px",
  buttonHeight = "45px",
  fontSizeSmall = "20px",
  fontSizeLarge = "24px",
  sx = {}, 
}) {
  
  const theme = useTheme();
  const isSmallScreen = useMediaQuery("(max-width:600px)");

  const baseStyle = {
    width: buttonWidth,
    height: buttonHeight,
    fontSize: isSmallScreen ? fontSizeSmall : fontSizeLarge,
    textTransform: "none",
    border: "1px solid #02732A",
    backgroundColor: theme.palette.corTextoLateral,
    color: theme.palette.corTextoSegundario,
    "&.Mui-selected": {
      backgroundColor: theme.palette.corPrimaria,
      color: theme.palette.corTextoLateral,
      "&:hover": { backgroundColor: theme.palette.corPrimaria },
    },
    ...sx,
  };

  return (
    <Box>
      <ToggleButtonGroup value={value} exclusive onChange={onChange}>
        {options.map((opt) => (
          <ToggleButton key={opt.value} value={opt.value} sx={baseStyle}>
            {opt.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}
