import { Dialog, DialogTitle, DialogContent, DialogActions, Typography, IconButton, Box, TextField, Autocomplete } from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import CloseIcon from "@mui/icons-material/Close";
import { useState, useEffect } from "react";
import { useTheme } from "@mui/material/styles";
import { Help } from './Help';

export function ModalRelatoriosConsignatarios({ open, onClose, onApply }) {
const [nomeBusca, setNomeBusca] = useState("");
const [opcoes, setOpcoes] = useState([]);
const [selecionado, setSelecionado] = useState([]);

const tema = useTheme();

useEffect(() => {
if (!open) return;

// Substituir dados falsos por algo que pegue os dados do back
const dadosFalsos = [
  "Auto Peças Silva",
  "Oficina São José",
  "Distribuidora MecaParts",
  "Consignado AutoMix",
  "Peças e Cia",
  "TopCar Consignados",
];

const filtrados = dadosFalsos.filter((nome) =>
  nome.toLowerCase().includes(nomeBusca.toLowerCase())
);
setOpcoes(filtrados);


}, [nomeBusca, open]);

const handleAplicarFiltros = () => {
onApply({ consignatario: selecionado });
onClose();
};

const bordasVerdes = {
"& .MuiOutlinedInput-notchedOutline": {
borderColor: tema.palette.corPrimaria,
borderRadius: "0",
},
"&:hover .MuiOutlinedInput-notchedOutline": {
borderColor: tema.palette.corPrimaria,
borderRadius: "0",
},
"& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
borderColor: tema.palette.corPrimaria,
borderRadius: "0",
},
"& .MuiInputBase-input": {
backgroundColor: tema.palette.corTextoLateral,
borderRadius: "0",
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
          Nome do Consignatário
        </Typography>
        <Autocomplete
          multiple
          freeSolo
          options={opcoes}
          value={selecionado}
          onInputChange={(event, newInputValue) => setNomeBusca(newInputValue)}
          onChange={(event, newValue) => setSelecionado(newValue)}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="Digite o nome do consignatário"
              variant="outlined"
              size="small"
              sx={bordasVerdes}
            />
          )}
        />
      </Box>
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
