import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, IconButton  } from "@mui/material";
import { BotaoVariante } from "./BotaoVariante";
import CloseIcon from "@mui/icons-material/Close";

export function ModalConfirmacao({ open, onClose, onConfirm, titulo, mensagem }) {
  return (
    <Dialog open={open} onClose={onClose}>

      <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center"}}>
        {titulo}
        <IconButton onClick={onClose}>
          <CloseIcon></CloseIcon>
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Typography>{mensagem}</Typography>
      </DialogContent>

      <DialogActions>
        <BotaoVariante variacaoBotao={'botaoSalvar'} onClick={onConfirm}>Confirmar</BotaoVariante>
        <BotaoVariante variacaoBotao={'botaoCancelar'} onClick={onClose}>Cancelar</BotaoVariante>
      </DialogActions>

    </Dialog>
  );
}
