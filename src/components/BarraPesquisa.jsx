import { TextField, InputAdornment, useMediaQuery, useTheme } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export const BarraPesquisa = ({ placeholder, value, onChange }) => {

const tema = useTheme();
const MenorSm = useMediaQuery(tema.breakpoints.down('sm'));

  return (
    <TextField value={value} onChange={onChange} placeholder={placeholder} size={"small"} variant={"outlined"}
      sx={{
        width: MenorSm ? "85%" : "50%",
        borderRadius: "25px",
        "& .MuiOutlinedInput-root": {
          borderRadius: "25px",
          "& fieldset": {
            borderColor: "black",
          },
          "&:hover fieldset": {
            borderColor: "black",
          },
          "&.Mui-focused fieldset": {
            borderColor: "black",
          },
        },
      }}

      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "black" }} />
            </InputAdornment>
          ),
        },
      }}
    />
  );
};
