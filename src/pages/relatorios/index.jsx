
import { Button, Typography } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import api from '../../services/api';

export function TelaRelatorios() {
  const handleClick = () => {
    api.post("/relatorios/ultimo-lote/enviar-email")
  }
  return (

    <TelaLayoutBase titulo={'RELATÓRIOS'} subtitulo={'/INFORMAÇÕES'}>
      <Button onClick={handleClick}>Enviar ultimo lote</Button>
    </TelaLayoutBase>
  )
}

