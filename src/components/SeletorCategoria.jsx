import { Dialog, DialogTitle, DialogContent, DialogActions, IconButton } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import { InputVariante } from "./InputVariante";
import { BotaoVariante } from "./BotaoVariante";
import LabelComInputVariante from "./LabelComInputVariante";
import { useState } from "react";
import { Autocomplete, Box, TextField, useTheme } from "@mui/material";
import useCategoria from "../hooks/useCategoria";
import { useEffect } from "react";

export function ModalCadastroCategoria({ open, onClose, onSaved }) {

  const [nomeCategoria, setNomeCategoria] = useState('');
  const { save } = useCategoria();

  const handleSalvar = async () => {
  const nome = nomeCategoria.trim();
  if (!nome) return;

  const objeto = { nome }; 

  await save(objeto); 
  setNomeCategoria('');
  onSaved && onSaved();
  onClose();
};

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center"}}>
        CADASTRO DE CATEGORIA
        <IconButton onClick={onClose}><CloseIcon /></IconButton>
      </DialogTitle>

      <DialogContent>
        <LabelComInputVariante label="Nome da Categoria">
          <InputVariante size="small" value={nomeCategoria} onChange={(e) => setNomeCategoria(e.target.value)} />
        </LabelComInputVariante>
      </DialogContent>

      <DialogActions>
        <BotaoVariante variacaoBotao='botaoSalvar' onClick={handleSalvar}>Salvar</BotaoVariante>
        <BotaoVariante variacaoBotao='botaoCancelar' onClick={onClose}>Cancelar</BotaoVariante>
      </DialogActions>
    </Dialog>
  );
}

export function SeletorCategoria({ value, onChange }) {

  const { categoriasList, carregar } = useCategoria();
  const [modalOpen, setModalOpen] = useState(false);
  const tema = useTheme();

  useEffect(() => {
    carregar();
  }, [carregar]);


  const bordasVerdes = {
    '& .MuiOutlinedInput-notchedOutline': { borderColor: tema.palette.corPrimaria, borderRadius: 0 },
    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: tema.palette.corPrimaria },
    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: tema.palette.corPrimaria },
    '& .MuiInputBase-input': { backgroundColor: tema.palette.corTextoLateral, borderRadius: 0 },
  };

  const opcoes = [
    { label: "+ Adicionar categoria", isAdd: true },
    ...categoriasList.map(c => ({ label: c.nome }))
  ];

  return (
    <>
      <Autocomplete
        multiple
        sx={bordasVerdes}
        options={opcoes}
        getOptionLabel={(option) => option.label}
        value={(value || []).map(v => ({ label: v }))}
        onChange={(event, newValue) => {
          const ultima = newValue[newValue.length - 1];
          if (ultima?.isAdd) {
            setModalOpen(true);
            return;
          }
          onChange(newValue.map(v => v.label));
        }}
        renderOption={(props, option) => {
          const { key, ...rest } = props;
          return <Box key={key} component="li" {...rest}>{option.label}</Box>;
        }}
        renderInput={(params) => (
          <TextField {...params} placeholder="Selecione as categorias" size="small"/>
        )}
      />

      <ModalCadastroCategoria open={modalOpen} onClose={() => setModalOpen(false)} onSaved={carregar}/>
    </>
  );
}