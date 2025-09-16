import { Autocomplete, TextField, InputAdornment, useMediaQuery, useTheme } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export const SeletorFornecedor = ({ fornecedores, value, onChange, desable }) => {
  const tema = useTheme();
  const MenorSm = useMediaQuery(tema.breakpoints.down("sm"));

  return (
    <Autocomplete
      options={fornecedores}
      value={value}
      onChange={(event, newValue) => onChange(newValue)}
      getOptionLabel={(option) => option?.nome || ""}
      renderInput={(params) => (
        <TextField
          {...params}
          disabled={desable}
          placeholder="Selecione um consignatário..."
          variant="outlined"
          size="small"
          sx={{
            width: MenorSm ? "80%" : "50%",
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
          slotProps={{
            input: {
              ...params.InputProps, 
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "black" }} />
                </InputAdornment>
              ),
            },
          }}
        />
      )}
    />
  );
};
