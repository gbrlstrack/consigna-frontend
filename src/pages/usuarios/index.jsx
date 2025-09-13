import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { CardUsuarios } from "../../components/CardUsuarios";
import { BotaoVariante } from "../../components/BotaoVariante";
import { TelaLayoutBase } from "../../layouts/TelaLayoutBase";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

export function TelaUsuarios() {

  const [usuarios, setUsuarios] = useState([]);

  const adicionarUsuario = () => {
  setUsuarios(prev => [...prev, { novo: true }]);
};

  const salvarUsuario = (usuarioSalvo, index) => {
    const novaLista = [...usuarios];
    novaLista[index] = { ...usuarioSalvo, novo: false };
    setUsuarios(novaLista);
  };

  return (
    <TelaLayoutBase titulo={'USÚARIOS'} subtitulo={'/REDEFINIR SENHA'}>

      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>

        <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon/>}
        sx={{width:'120px'}} onClick={adicionarUsuario}>NOVO</BotaoVariante>

        <Box>
          {usuarios.map((usuario, index) => (
          <CardUsuarios
            key={index}
            usuario={usuario}
            novo={usuario.novo}
            onSalvar={(usuarioSalvo) => salvarUsuario(usuarioSalvo, index)}
          />
          ))}
        </Box>
      
      </Box>
    </TelaLayoutBase>
  )
}

