import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { CardUsuarios } from "../../components/CardUsuarios";
import { BotaoVariante } from "../../components/BotaoVariante";
import { TelaLayoutBase } from "../../layouts/TelaLayoutBase";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import useUsers from "../../hooks/useUsers";

export function TelaUsuarios() {
  const [novo, setNovo] = useState(false);
  const { userList, save, update, destroy } = useUsers()
  const adicionarUsuario = () => {
    setNovo(true);
  };

  const salvarUsuario = (usuarioSalvo) => {
    if (usuarioSalvo.id) {
      update(usuarioSalvo.id, usuarioSalvo)
      return;
    }
    save(usuarioSalvo)
    setNovo(false)
  };

  const handleClickDelete = (id) => {
    destroy(id)
  }

  return (
    <TelaLayoutBase titulo={'USÚARIOS'} subtitulo={'/REDEFINIR SENHA'}>

      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>

        <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon />}
          sx={{ width: '120px' }} onClick={adicionarUsuario}>NOVO</BotaoVariante>

        <Box>
          {novo && (
            <CardUsuarios
              key={'index'}
              novo={novo}
              onSalvar={(usuarioSalvo) => salvarUsuario(usuarioSalvo)}
            />
          )}
          {userList?.map((usuario, index) => (
            <CardUsuarios
              onDelete={handleClickDelete}
              key={index}
              usuario={usuario}
              onSalvar={(usuarioSalvo) => salvarUsuario(usuarioSalvo, index)}
            />
          ))}
        </Box>

      </Box>
    </TelaLayoutBase>
  )
}

