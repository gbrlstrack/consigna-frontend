import { Tooltip, IconButton } from "@mui/material";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

export function Help({ text, PopperProps }) {
  return (
    <Tooltip
      title={text}
      PopperProps={{ disablePortal: true, ...PopperProps }}
    >
      <IconButton size="small" color="info">
        <HelpOutlineIcon fontSize="small" />
      </IconButton>
    </Tooltip>
  );
}
