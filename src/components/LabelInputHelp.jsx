import { Box, Typography, InputAdornment, IconButton } from "@mui/material";
import { useTheme } from "@emotion/react";
import { Help } from './Help';

export function LabelInputHelp({ 
  label, 
  obrigatorio = false, 
  helpText, 
  children 
}) {
  const tema = useTheme();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
      <Typography 
        sx={{ fontWeight: 400, fontSize: { xs: '20px', sm: '24px' }, color: tema.palette.corTextoSegundario }}
      >
        {label}{obrigatorio && '*'}
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {children}
        {helpText && <Help text={helpText} PopperProps={{ disablePortal: true }} />}
      </Box>
    </Box>
  );
}
