import { Box, Typography, Checkbox, Paper, IconButton } from "@mui/material";
import { useState, useEffect } from "react";
import { InputVariante } from "./InputVariante";
import { BotaoVariante } from "./BotaoVariante";
import DeleteIcon from '@mui/icons-material/Delete';

export function CardUsuarios({ usuario, novo, onSalvar, onDelete }) {
  const [nome, setNome] = useState(usuario?.nome || "");
  const [login, setLogin] = useState(usuario?.login || "");
  const [senha, setSenha] = useState(usuario?.senha || "");
  const [novaSenha, setNovaSenha] = useState("");
  const [definirNovaSenha, setDefinirNovaSenha] = useState(false);

  useEffect(() => {
    if (!novo) setDefinirNovaSenha(false);
  }, [novo]);

  const handleSalvar = () => {
    const usuarioParaSalvar = {
      nome,
      login,
      senha: novo ? senha : novaSenha ? novaSenha : senha,
    };
    if (usuario?.id) {
      usuarioParaSalvar.id = usuario?.id
    }
    onSalvar(usuarioParaSalvar);
    setNome("");
    setLogin("");
    setSenha("");
    setNovaSenha("");
    setDefinirNovaSenha(false);

  };

  return (
    <Paper elevation={3} sx={{
      p: 3, mb: 3, borderRadius: 4, backgroundColor: "corSegundaria",
      display: "flex", flexDirection: "row", gap: 4, width: "90%",
    }}>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>

        <Box>
          <Typography color="corTextoPrimario" fontWeight={'bold'}>
            Nome
          </Typography>

          <InputVariante size="small" value={nome} onChange={(e) => setNome(e.target.value)} disabled={!novo} />
        </Box>

        <Box>
          <Typography color="corTextoPrimario" fontWeight={'bold'}>
            Usuário
          </Typography>

          <InputVariante size="small" value={login} onChange={(e) => setLogin(e.target.value)} disabled={!novo} />
        </Box>

        <Box>
          <Typography color="corTextoPrimario" fontWeight={'bold'}>
            Senha
          </Typography>

          <InputVariante size="small" type="password" onChange={(e) => setSenha(e.target.value)} disabled={!novo} />
        </Box>

      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 2, justifyContent: 'flex-start' }}>

        <Box display="flex" alignItems="center" gap={1} sx={{ marginLeft: '-10px', marginTop: '12px' }}>

          <Checkbox
            checked={definirNovaSenha}
            onChange={(e) => setDefinirNovaSenha(e.target.checked)}
            disabled={novo}
            size='large'
            sx={{
              color: 'green',
              '&.Mui-checked': {
                color: 'green',
              },
            }}
          />

          <Typography color="corTextoPrimario">Definir uma nova senha</Typography>
        </Box>

        <Box>

          <Typography color="corTextoPrimario" fontWeight={'bold'}>Nova Senha</Typography>

          <InputVariante size="small" type="password" value={novaSenha}
            onChange={(e) => setNovaSenha(e.target.value)} disabled={!definirNovaSenha && !novo} />

        </Box>

        <Box display={'flex'} flexDirection={'row'} alignItems={'center'} width={'100%'} mt={'auto'}>

          <BotaoVariante variacaoBotao="botaoPadrao" sx={{ px: 5, marginTop: '8px' }} onClick={handleSalvar}>
            SALVAR
          </BotaoVariante>

          <IconButton onClick={() => onDelete(usuario?.id)} color="error" sx={{ marginLeft: 'auto', }}>
            <DeleteIcon fontSize="large" />
          </IconButton>

        </Box>

      </Box>
    </Paper>
  );
}
