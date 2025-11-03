
import LabelComInputVariante from '../../components/LabelComInputVariante'
import { InputVariante } from "../../components/InputVariante";
import { Typography, Box, useTheme } from "@mui/material";
import { BotaoVariante } from "../../components/BotaoVariante";
import logo from '../../assets/logoConsigna.svg';
import { useNavigate } from 'react-router-dom';

export function TelaEsqueciSenha() {

    const tema = useTheme();
    const navegacao = useNavigate();

    return(
        <Box width="100%" minHeight="100vh" display="flex" flexDirection={'column'} 
            justifyContent="center" alignItems="center" gap={3}>

            <Typography sx={{color: tema.palette.corTextoPrimario}} fontSize={25}
            >DIGITE O CÓDIGO DE VERIFICAÇÃO ENVIADO PARA O E-MAIL CADASTRADO</Typography>

            <LabelComInputVariante label='Codigo de verificação'>
                <InputVariante size='medium' >
                </InputVariante>
            </LabelComInputVariante>

            <Box display={'flex'} flexDirection={'row'} gap={2}>
                 <BotaoVariante variacaoBotao={'botaoCancelar'} size='large'
                 onClick={() => navegacao('/login')}>VOLTAR</BotaoVariante>
                  <BotaoVariante variacaoBotao={'botaoSalvar'} size='large'>CONTINUAR</BotaoVariante>
            </Box>

            <Box component="img" src={logo} width={{ xs: 100, md: 300, lg: 400 }} />

        </Box>
    )
}