import { Dialog, DialogTitle, DialogContent, DialogActions, Typography, IconButton, Box, TextField } from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import CloseIcon from "@mui/icons-material/Close";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ptBR } from "date-fns/locale/pt-BR";
import { Autocomplete } from "@mui/material";
import { useState } from "react";
import { useTheme } from "@mui/material/styles";
import { Help } from './Help';

export function ModalRelatoriosPecas({ open, onClose, onApply }) {
  const [categoria, setCategoria] = useState([]);
  const [dataInicio, setDataInicio] = useState(null);
  const [dataFim, setDataFim] = useState(null);

  // Atualizar com categorias reais
  const opcoesCategoria = ["Aberto", "Fechado"];
  const tema = useTheme();

  const handleAplicarFiltrosPecas = () => {
    onApply({
      status: categoria,
      data: { inicio: dataInicio, fim: dataFim },
    });
    onClose();
  };

  const bordasVerdes = {
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: tema.palette.corPrimaria,
      borderRadius: '0',
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: tema.palette.corPrimaria,
      borderRadius: '0',
    },
    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: tema.palette.corPrimaria,
      borderRadius: '0',
    },
    '& .MuiInputBase-input': {
      backgroundColor: tema.palette.corTextoLateral,
      borderRadius: '0',
    },
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <span>Filtros</span>
           <Help text="Selecione os filtros desejados para a geração do relatório."
           PopperProps={{ disablePortal: true }}  
           />
        </Box>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box display="flex" flexDirection="column" gap={3} mt={1}>
          <Box>
            <Typography fontWeight="bold" mb={1} sx={{ color: tema.palette.corTextoPrimario }}>
              Categoria
            </Typography>
            <Autocomplete
              sx={bordasVerdes}
              multiple
              options={opcoesCategoria}
              value={categoria}
              onChange={(event, newValue) => setCategoria(newValue)}
              renderInput={(params) => (
                <TextField {...params} placeholder="Selecione a categoria" variant="outlined" size="small" />
              )}
            />
          </Box>

          <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ptBR}>
            <Box>
              <Typography fontWeight="bold" mb={1} sx={{ color: tema.palette.corTextoPrimario }}>
                Data de Entrada
              </Typography>
              <Box display="flex" gap={2}>
                <DatePicker
                  label="Início"
                  value={dataInicio}
                  onChange={setDataInicio}
                  maxDate={new Date()}
                  slotProps={{ textField: { size: "small", fullWidth: true, sx: bordasVerdes } }}
                />
                <DatePicker
                  label="Fim"
                  value={dataFim}
                  onChange={setDataFim}
                  minDate={dataInicio}
                  slotProps={{ textField: { size: "small", fullWidth: true, sx: bordasVerdes } }}
                />
              </Box>
            </Box>
          </LocalizationProvider>
        </Box>
      </DialogContent>

      <DialogActions>
        <BotaoVariante variacaoBotao="botaoCancelar" onClick={onClose}>
          Cancelar
        </BotaoVariante>
        <BotaoVariante variacaoBotao="botaoSalvar" onClick={handleAplicarFiltrosPecas}>
          Aplicar
        </BotaoVariante>
      </DialogActions>
    </Dialog>
  );
}
