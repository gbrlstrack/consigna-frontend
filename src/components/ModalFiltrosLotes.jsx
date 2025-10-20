import { Dialog, DialogTitle, DialogContent, DialogActions, Typography, IconButton, Box, TextField } from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import CloseIcon from "@mui/icons-material/Close";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ptBR } from "date-fns/locale/pt-BR";
import { Autocomplete } from "@mui/material";
import { useState } from "react";
import { useTheme } from "@mui/material/styles";

export function ModalFiltros({ open, onClose, onApply }) {
  const [statusSelecionado, setStatusSelecionado] = useState([]);
  const [dataEntradaInicio, setDataEntradaInicio] = useState(null);
  const [dataEntradaFim, setDataEntradaFim] = useState(null);
  const [dataFechamentoInicio, setDataFechamentoInicio] = useState(null);
  const [dataFechamentoFim, setDataFechamentoFim] = useState(null);

  const opcoesStatus = ["Aberto", "Fechado"];

  const tema = useTheme();

  const handleAplicarFiltros = () => {
    onApply({
      status: statusSelecionado,
      dataEntrada: { inicio: dataEntradaInicio, fim: dataEntradaFim },
      dataFechamento: { inicio: dataFechamentoInicio, fim: dataFechamentoFim },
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
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center",}}> 
        Filtros

        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>

      </DialogTitle>

      <DialogContent>
        <Box display="flex" flexDirection="column" gap={3} mt={1}>

          <Box>
            <Typography fontWeight="bold" mb={1} sx={{color: tema.palette.corTextoPrimario}}>Status</Typography>
            <Autocomplete
              sx={bordasVerdes}
              multiple
              options={opcoesStatus}
              value={statusSelecionado}
              onChange={(event, newValue) => setStatusSelecionado(newValue)}
              renderInput={(params) => (
                <TextField {...params} placeholder="Selecione o status" variant="outlined" size="small" />
              )}
            />
          </Box>

          <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ptBR}>
            <Box>
              <Typography fontWeight="bold" mb={1} sx={{color: tema.palette.corTextoPrimario}}>Data de Entrada</Typography>
              <Box display="flex" gap={2}>
                <DatePicker
                  label="Início"
                  value={dataEntradaInicio}
                  onChange={setDataEntradaInicio}
                  maxDate={new Date()}
                  slotProps={{ textField: { size: "small", fullWidth: true, sx:bordasVerdes}}} 
                />
                <DatePicker
                  label="Fim"
                  value={dataEntradaFim}
                  onChange={setDataEntradaFim}
                  maxDate={new Date()}
                  slotProps={{ textField: { size: "small", fullWidth: true, sx:bordasVerdes}}}

                />
              </Box>
            </Box>

            <Box>
              <Typography fontWeight="bold" mb={1} sx={{color: tema.palette.corTextoPrimario}}>Data de Fechamento</Typography>
              <Box display="flex" gap={2}>
                <DatePicker
                  label="Início"
                  value={dataFechamentoInicio}
                  onChange={setDataFechamentoInicio}
                  maxDate={new Date()}
                  slotProps={{ textField: { size: "small", fullWidth: true, sx:bordasVerdes}}}
                />
                <DatePicker
                  label="Fim"
                  value={dataFechamentoFim}
                  onChange={setDataFechamentoFim}
                  maxDate={new Date()}
                  slotProps={{ textField: { size: "small", fullWidth: true, sx:bordasVerdes}}}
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
        <BotaoVariante variacaoBotao="botaoSalvar" onClick={handleAplicarFiltros}>
          Aplicar
        </BotaoVariante>
      </DialogActions>
    </Dialog>
  );
}
