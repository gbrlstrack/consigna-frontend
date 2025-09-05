import { styled } from '@mui/system';
import Button from '@mui/material/Button';

export const BotaoVariante = styled(Button)(({ variacaoBotao, theme }) => {
  const colorStyles = {
    botaoPadrao: {
      backgroundColor: theme.palette.corBotaoSalvar,
      color: theme.palette.corTextoLateral,
      borderRadius: '8px',
    },
    botaoSalvar: {
      backgroundColor: theme.palette.corTextoLateral,
      color: theme.palette.corBotaoSalvar,
      borderRadius: '5px',
      border: `2px solid ${theme.palette.corBotaoSalvar}`,
      '&:hover': {
        backgroundColor: theme.palette.corBotaoSalvar,
        fontWeight: 'bold',
        color:theme.palette.corTextoLateral
      },
    },
    botaoCancelar: {
      backgroundColor: theme.palette.corTextoLateral,
      color: theme.palette.corBotaoCancelar,
      borderRadius: '5px',
      border: `2px solid ${theme.palette.corBotaoCancelar}`,
      '&:hover': {
        backgroundColor: theme.palette.corBotaoCancelar,
        fontWeight: 'bold',
        color:theme.palette.corTextoLateral
      },
    }, 
  };

  return colorStyles[variacaoBotao];
});


