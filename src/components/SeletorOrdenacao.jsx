import { Autocomplete, TextField, InputAdornment, useMediaQuery, useTheme } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export const SeletorOrdenacao = ({ por, value, onChange }) => {
  const tema = useTheme();
  const MenorSm = useMediaQuery(tema.breakpoints.down("sm"));

  return (
    <Autocomplete
      options={por}
      value={value}
      onChange={(event, newValue) => onChange(newValue)}
      getOptionLabel={(option) => option?.por || ""}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Ordenar Por"
          variant="outlined"
          size="small"
          sx={{
            minWidth: MenorSm ? "150px" : "200px",
            backgroundColor: "white",
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: tema.palette.corPrimaria,
              },
              "&:hover fieldset": {
                borderColor: tema.palette.corPrimaria,
              },
              "&.Mui-focused fieldset": {
                borderColor: tema.palette.corPrimaria,
              },
            },
          }}
        />
      )}
    />
  );
};
