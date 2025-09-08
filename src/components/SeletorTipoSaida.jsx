import { Autocomplete, TextField, InputAdornment, useMediaQuery, useTheme } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export const SeletorTipoSaida = ({ tipo, value, onChange }) => {
  const tema = useTheme();
  const MenorSm = useMediaQuery(tema.breakpoints.down("sm"));

  return (
    <Autocomplete
      options={tipo}
      value={value}
      onChange={(event, newValue) => onChange(newValue)}
      getOptionLabel={(option) => option?.nome || ""}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Tipo Saída"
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
