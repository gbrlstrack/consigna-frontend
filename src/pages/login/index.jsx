import { Grid, Box, Typography, Paper, Link } from '@mui/material';
import logo from '../../assets/logoConsigna.svg';
import { BotaoVariante } from '../../components/BotaoVariante';
import { InputVariante } from '../../components/InputVariante';
import { useNavigate } from "react-router-dom";

export function TelaLogin() {

  const navegacao = useNavigate();

  const entrar = () => {
    navegacao('/consignatarios');
  };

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
        <Paper elevation={3} sx={{ p: 4, borderRadius: 4, backgroundColor: '#D5EABE', width: "100%", height: 500}}>

          <Typography variant="h4" color="corTextoPrimario" fontWeight="bold" textAlign="center" mb={3}>
            ENTRAR
          </Typography>
          
          <Typography variant="body1" color="corTextoPrimario" fontWeight="bold">
            Usuário
          </Typography>
          <InputVariante fullWidth sx={{ mb: 2 }} />

          <Typography variant="body1" color="corTextoPrimario" fontWeight="bold">
            Senha
          </Typography>
          
          <InputVariante type="password" fullWidth />

          <Link href="#" underline="hover" sx={{ fontSize: '0.8rem', display: 'block', mb: 4 }}>
            Esqueci minha senha
          </Link>

          <BotaoVariante variacaoBotao="botaoPadrao" sx={{ width: '150px', mx: 'auto', display: 'block' }} onClick={entrar}>
            ENTRAR
          </BotaoVariante>
        </Paper>
      </Box>

    </Box>
  )
}
