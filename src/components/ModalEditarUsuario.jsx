import { Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Box, Checkbox, FormControlLabel } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import { InputVariante } from "./InputVariante";
import { BotaoVariante } from "./BotaoVariante";
import LabelComInputVariante from "./LabelComInputVariante";
import { useState, useEffect } from "react";
import { ModalErro } from "./ModalErro";

export default function ModalEditarUsuario({ open, onClose, usuarioSelecionado, onSave }) {

  const [form, setForm] = useState({
    nome: '',
    login: '',
    email: '',
    senhaAntiga: '',
    novaSenha: '',
  });

  const [definirNovaSenha, setDefinirNovaSenha] = useState(false);
  const [erroGeral, setErroGeral] = useState('');
  const [abrirModalErro, setAbrirModalErro] = useState(false);

  useEffect(() => {
    if (usuarioSelecionado) {
      setForm({
        nome: usuarioSelecionado.nome || '',
        login: usuarioSelecionado.usuario || '',
        email: usuarioSelecionado.email || '',
        senhaAntiga: '',
        novaSenha: '',
      });
      setDefinirNovaSenha(false);
    }
  }, [usuarioSelecionado]);

  const handleChange = (campo, valor) => {
    setForm(prev => ({ ...prev, [campo]: valor }));
  };

  const handleSalvar = async () => {
    setErroGeral('');

    try {
      const dadosAtualizados = {
        nome: form.nome,
        login: form.login, 
        email: form.email,
      };

      if (definirNovaSenha) {
        if (!form.senhaAntiga || !form.novaSenha) {
          setErroGeral("Preencha os campos de senha antiga e nova senha.");
          setAbrirModalErro(true);
          return;
        }
        dadosAtualizados.senhaAntiga = form.senhaAntiga;
        dadosAtualizados.novaSenha = form.novaSenha;
      }

      await onSave(usuarioSelecionado.id, dadosAtualizados);
      onClose();
    } catch (erro) {
      console.error(erro);
      setErroGeral("Erro ao atualizar usuário. Tente novamente.");
      setAbrirModalErro(true);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>

      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontWeight: "bold",
          fontSize: "1.1rem",
          pb: 1,
        }}
      >
        EDIÇÃO DE USUÁRIO
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>

        <Box sx={{ display: "flex", gap: 2 }}>
          <LabelComInputVariante label="Nome" sx={{ flex: 1 }}>
            <InputVariante
              size="small"
              value={form.nome}
              disabled
            />
          </LabelComInputVariante>

          <LabelComInputVariante label="Login" sx={{ flex: 1 }}>
            <InputVariante
              size="small"
              value={form.login}
              disabled
            />
          </LabelComInputVariante>
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          <LabelComInputVariante label="Email" sx={{ flex: 1 }}>
            <InputVariante
              size="small"
              value={form.email}
              onChange={e => handleChange('email', e.target.value)}
            />
          </LabelComInputVariante>
        </Box>

        <FormControlLabel
          control={
            <Checkbox
              checked={definirNovaSenha}
              onChange={(e) => setDefinirNovaSenha(e.target.checked)}
            />
          }
          label="Definir nova senha"
          sx={{ mt: 1 }}
        />

        {definirNovaSenha && (
          <Box sx={{ display: "flex", gap: 2 }}>
            <LabelComInputVariante label="Senha atual" sx={{ flex: 1 }}>
              <InputVariante
                size="small"
                type="password"
                value={form.senhaAntiga}
                onChange={e => handleChange('senhaAntiga', e.target.value)}
              />
            </LabelComInputVariante>

            <LabelComInputVariante label="Nova senha" sx={{ flex: 1 }}>
              <InputVariante
                size="small"
                type="password"
                value={form.novaSenha}
                onChange={e => handleChange('novaSenha', e.target.value)}
              />
            </LabelComInputVariante>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ justifyContent: "flex-end", px: 3, pb: 2 }}>
        <BotaoVariante variacaoBotao="botaoSalvar" onClick={handleSalvar}>Salvar</BotaoVariante>
        <BotaoVariante variacaoBotao="botaoCancelar" onClick={onClose}>Cancelar</BotaoVariante>
      </DialogActions>

      <ModalErro open={abrirModalErro} onClose={() => setAbrirModalErro(false)} mensagem={erroGeral} />
    </Dialog>
  );
}
