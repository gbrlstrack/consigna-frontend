import { Grid, Box, Typography, Paper, Link } from '@mui/material';
import logo from '../../assets/logoConsigna.svg';
import { BotaoVariante } from '../../components/BotaoVariante';
import { InputVariante } from '../../components/InputVariante';
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useCallback, useEffect, useState } from 'react';
import { login, validarToken, forgotPassword } from '../../services/login';
import { ModalErro } from '../../components/ModalErro';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { IconButton, InputAdornment } from '@mui/material';
import { useTheme } from '@mui/material';

export function TelaLogin() {

  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [modalErroAberto, setModalErroAberto] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [searchParams] = useSearchParams()
  const tokenFromUrl = searchParams.get("token")
  const navegacao = useNavigate();
  const tema = useTheme();

  const alternarVisibilidadeSenha = () => {
    setMostrarSenha(!mostrarSenha);
  };

  const handleToken = useCallback(async () => {
    if (tokenFromUrl) {
      const response = await validarToken(tokenFromUrl);
      if (response.status === 200) {
        localStorage.setItem('token', response.data.token);
        navegacao('/usuarios');
      }
    }
  }, [navegacao, tokenFromUrl])

  useEffect(() => {
    handleToken()
  }, []);

  const entrar = async () => {

    localStorage.removeItem("token");

    try {
      const response = await login(usuario, senha);
      const token = response.data.token;
      const idLogado = response.data.id
      localStorage.setItem('idLogado', idLogado)
      localStorage.setItem('token', token);
      navegacao('/consignatarios');
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      setErro('Usuário ou senha inválidos.');
      setModalErroAberto(true);
    }
  };

  const esqueciSenha = async () => {

    if (!usuario) {
      setErro("Digite um usuario");
      setModalErroAberto(true);
      return
    }

    const response = await forgotPassword(usuario)

    if (response.status === 200) {
      setErro("Você recebeu um e-mail para trocar sua senha");
      setModalErroAberto(true);
    }
  }

  return (

    <Box width="100%" minHeight="100vh" display="flex" flexDirection={{ xs: 'column', md: 'row' }}
      justifyContent="center" alignItems="center" p={2} >

      <Box display="flex" flexDirection="column" alignItems={{ xs: "center", md: "flex-start" }}
        width={{ xs: "100%", md: "50%" }} textAlign={"center"}>

        <Typography variant="h3" color="corTextoPrimario" fontWeight="bold" sx={{ mb: 2 }}>
          Olá,
        </Typography>

        <Typography variant="h3" color="corTextoPrimario" fontWeight="bold" sx={{ mb: 4 }}>
          Bem vindo de volta!
        </Typography>

        <Box component="img" src={logo} width={{ xs: 250, md: 400, lg: 500 }} />
      </Box>

      <Box width={{ xs: "100%", sm: 400 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 4, backgroundColor: '#D5EABE', width: "100%", height: 500 }}>

          <Typography variant="h4" color="corTextoPrimario" fontWeight="bold" textAlign="center" mb={3}>
            ENTRAR
          </Typography>

          <Typography variant="body1" color="corTextoPrimario" fontWeight="bold">
            Usuário
          </Typography>
          <InputVariante fullWidth sx={{ mb: 2 }} value={usuario} onChange={(e) => setUsuario(e.target.value)} />

          <Typography variant="body1" color="corTextoPrimario" fontWeight="bold">
            Senha
          </Typography>
          <InputVariante type={mostrarSenha ? "text" : "password"} fullWidth value={senha}
            onChange={(e) => setSenha(e.target.value)}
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

          <Link href="#" underline="hover" sx={{ fontSize: '0.8rem', display: 'block', mb: 4 }}
            onClick={esqueciSenha}>
            Esqueci minha senha
          </Link>

          <BotaoVariante variacaoBotao="botaoPadrao" sx={{ width: '150px', mx: 'auto', display: 'block' }} onClick={entrar}>
            ENTRAR
          </BotaoVariante>
        </Paper>
      </Box>

      <ModalErro titulo={'Erro no login'} mensagem={erro} open={modalErroAberto}
        onClose={() => setModalErroAberto(false)}></ModalErro>

    </Box>
  )
}
