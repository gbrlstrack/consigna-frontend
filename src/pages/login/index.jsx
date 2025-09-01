
import { Grid, Box, Typography, Paper, TextField, Button, Link } from '@mui/material';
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
    <Grid container sx={{minHeight: '100vh'}} spacing={20}>
        <Grid item xs={12} md={6} display={'flex'} flexDirection={'column'} justifyContent={'center'} alignItems={'left'} marginInlineStart={25}>
            <Typography variant='h3' color='corTextoPrimario' fontWeight='bold' sx={{mb:2}}>
              Olá,
            </Typography >
            <Typography variant="h3" color="corTextoPrimario" fontWeight="bold" sx={{ mb: 4 }}>
              Bem vindo de volta! 
            </Typography>

            <img src={logo} width={500}></img>
        </Grid>

        <Grid item xs={12} md={6} display="flex" justifyContent="center" alignItems="center">
          <Paper elevation={3} sx={{ p: 4, borderRadius: 4, backgroundColor: '#D5EABE', width: 400, height: 500}}>
            <Typography variant="h4" color="corTextoPrimario" fontWeight="bold" textAlign="center" mb={3}>
              ENTRAR
            </Typography>
            
            <Typography variant='h10' color='corTextoPrimario' fontWeight='bold' margin='2px'>Usuario</Typography>
            <InputVariante sx={{mb:'15px'}}></InputVariante>

            <Typography variant='h10' color='corTextoPrimario' fontWeight='bold' margin='2px'>Senha</Typography>
            <InputVariante type='password'></InputVariante>
            
            <Link href="#" underline="hover" sx={{ fontSize: '0.8rem', display: 'block', mb: 5 }}>
              Esqueci minha senha
            </Link>

            <BotaoVariante variacaoBotao='botaoPadrao' size='large' sx={{width:'150px', mx: 'auto', display: 'block' }}
            onClick={entrar}>ENTRAR</BotaoVariante>
            
          </Paper>
        </Grid>
    </Grid>
  )
}

