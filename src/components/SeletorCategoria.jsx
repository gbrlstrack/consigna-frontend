import { Dialog, DialogTitle, DialogContent, DialogActions, IconButton } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import { InputVariante } from "./InputVariante";
import { BotaoVariante } from "./BotaoVariante";
import LabelComInputVariante from "./LabelComInputVariante";
import { useState } from "react";
import { Autocomplete, Box, TextField, useTheme } from "@mui/material";

export  function DrawerCadastroCategoria({ open, onClose, onSave }) {

    const [nomeCategoria, setNomeCategoria] = useState('');

    const handleSalvar = () => {
        if (!nomeCategoria.trim()) return; 
        onSave(nomeCategoria.trim()); 
        setNomeCategoria('');
        onClose();
    }

    return (
        <Dialog open={open} onClose={onClose}>

            <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            CADASTRO DE CATEGORIA

                <IconButton onClick={onClose}>
                    <CloseIcon></CloseIcon>
                </IconButton>

            </DialogTitle>

            <DialogContent>
                <LabelComInputVariante label="Nome da Categoria">
                    <InputVariante size="small" value={nomeCategoria} onChange={e => setNomeCategoria(e.target.value)}/>
                </LabelComInputVariante>
            </DialogContent>

            <DialogActions>
                <BotaoVariante variacaoBotao={'botaoSalvar'} onClick={handleSalvar}>Salvar</BotaoVariante>
                <BotaoVariante variacaoBotao={'botaoCancelar'} onClick={onClose}>Cancelar</BotaoVariante>
            </DialogActions>

        </Dialog>
    );

}

export function SeletorCategoria() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const tema = useTheme();
  const opcoesStatus = ["Aberto", "Fechado"];

  const bordasVerdes = {
    '& .MuiOutlinedInput-notchedOutline': { borderColor: tema.palette.corPrimaria, borderRadius: 0 },
    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: tema.palette.corPrimaria },
    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: tema.palette.corPrimaria },
    '& .MuiInputBase-input': { backgroundColor: tema.palette.corTextoLateral, borderRadius: 0 },
  };

  const opcoesComAdicionar = ["+ Adicionar categoria", ...opcoesStatus];

  return (
    <>
      <Autocomplete
        sx={bordasVerdes}
        multiple
        options={opcoesComAdicionar}
        value={categoriaSelecionada}
        onChange={(event, newValue) => {
          if (newValue.includes("+ Adicionar categoria")) {
            setDrawerOpen(true); 
            setCategoriaSelecionada(prev => prev.filter(v => v !== "+ Adicionar categoria"));
          } else {
            setCategoriaSelecionada(newValue);
          }
        }}
        renderOption={(props, option) => (
          <Box component="li" {...props}>
            {option}
          </Box>
        )}
        renderInput={(params) => (
          <TextField {...params} placeholder="Selecione as categorias" variant="outlined" size="small" />
        )}
      />

      <DrawerCadastroCategoria
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSave={(novaCategoria) => {
          setCategoriaSelecionada(prev => [...prev, novaCategoria]);
          setDrawerOpen(false);
        }}
      />
    </>
  );
}
