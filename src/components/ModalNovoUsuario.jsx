import { Dialog, DialogTitle, DialogContent, DialogActions, IconButton } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import { InputVariante } from "./InputVariante";
import { BotaoVariante } from "./BotaoVariante";
import LabelComInputVariante from "./LabelComInputVariante";
import { useState } from "react";
import { validarEmail } from "../utils/validacoes";
import { ModalErro } from "./ModalErro";
import useUsers from "../hooks/useUsers";
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { InputAdornment } from '@mui/material';
import { IconButton as IconButtonMUI } from '@mui/material';
import { useTheme } from '@mui/material';


export default function ModalNovoUsuario({ open, onClose, onSave }) {

  const { save } = useUsers();
  const tema = useTheme();

  const [form, setForm] = useState({
    nome: '',
    login: '',
    senha: '',
    email: '',
  });

  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [abrirModalErro, setAbrirModalErro] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const alternarVisibilidadeSenha = () => {
    setMostrarSenha(!mostrarSenha);
  };

  const resetForm = () => {
    setForm({
      nome: '',
      login: '',
      senha: '',
      email: '',
    });
    setErros({});
  };

  const handleChange = (campo, valor) => {
    setForm(prev => ({ ...prev, [campo]: valor }));
    setErros(prev => ({ ...prev, [campo]: '' })); 
  };

  const validarCampos = () => {
    const novosErros = {};

    if (!form.nome || form.nome.trim().length < 3)
      novosErros.nome = "O nome deve ter pelo menos 3 caracteres";

    if (!form.usuario || form.usuario.trim().length < 5)
      novosErros.usuario = "O usuário deve ter pelo menos 5 caracteres";

    if (!form.senha || form.senha.trim().length < 6)
      novosErros.senha = "A senha deve ter pelo menos 6 caracteres";

    if (!form.email || !validarEmail(form.email))
      novosErros.email = "Digite um e-mail válido";

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleSalvar = async () => {
    setErroGeral("");

    if (!validarCampos()) return; 

    save(form)
      .then(() => {
        resetForm();
        if (onSave) onSave();
        onClose();
      })
      .catch(() => {
        setErroGeral("Erro ao cadastrar usuário. Tente novamente.");
        setAbrirModalErro(true);
      });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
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
        CADASTRO DE USUÁRIO
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 1.2, pt: 1 }}>
        <LabelComInputVariante label="Nome">
          <InputVariante
            size="small"
            value={form.nome}
            onChange={e => handleChange('nome', e.target.value)}
            error={!!erros.nome}
            helperText={erros.nome}
          />
        </LabelComInputVariante>

        <LabelComInputVariante label="Login">
          <InputVariante
            size="small"
            value={form.usuario}
            onChange={e => handleChange('usuario', e.target.value)}
            error={!!erros.usuario}
            helperText={erros.usuario}
          />
        </LabelComInputVariante>

        <LabelComInputVariante label="Senha">
          <InputVariante
            size="small"
            type={mostrarSenha ? "text" : "password"}
            value={form.senha}
            onChange={e => handleChange('senha', e.target.value)}
            error={!!erros.senha}
            helperText={erros.senha}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end" >
                  <IconButton onClick={alternarVisibilidadeSenha} sx={{ color: tema.palette.corTextoPrimario }}>
                    {mostrarSenha ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
        </LabelComInputVariante>

        <LabelComInputVariante label="Email">
          <InputVariante
            size="small"
            value={form.email}
            onChange={e => handleChange('email', e.target.value)}
            error={!!erros.email}
            helperText={erros.email}
          />
        </LabelComInputVariante>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "flex-end", px: 3, pb: 2 }}>
        <BotaoVariante variacaoBotao="botaoSalvar" onClick={handleSalvar}>Salvar</BotaoVariante>
        <BotaoVariante variacaoBotao="botaoCancelar" onClick={onClose}>Cancelar</BotaoVariante>
      </DialogActions>

      <ModalErro open={abrirModalErro} onClose={() => setAbrirModalErro(false)} mensagem={erroGeral} />
    </Dialog>
  );
}
