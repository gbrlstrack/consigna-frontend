
import { Box, Typography } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import { useNavigate } from "react-router-dom";

export function TelaLotes() {

  const navegacao = useNavigate();

  const NomeColunasLotes = [
    { key: 'nLote', label: 'N° LOTE', minWidth: 60 },
    { key: 'consignatario', label: 'CONSIGNATÁRIO', minWidth: 250 },
    { key: 'status', label: 'STATUS', minWidth: 80 },
    { key: 'dataEntrada', label: 'DATA DE ENTRADA', minWidth: 60 },
    { key: 'dataFechamento', label: 'DATA DE FECHAMENTO', minWidth: 60 }
  ];

  const testeLotes = [
  ] ;

  const testeEditar = (supplier) => {
    console.log('Editando:', supplier);
    alert(`Editar Lote: ${supplier.nLote}`);
  };

  const testeDeletar = (supplier) => {
    console.log('Deletando:', supplier);
    alert(`Deletar Lote: ${supplier.nLote}`);
  };

  const navegarNovoLote = () => {
    navegacao('/novo-lote');
  }

  return (
    <TelaLayoutBase titulo={'LOTES'} subtitulo={'/ENTRADAS'}>
      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>

        <BarraPesquisa placeholder={'Pesquisar por Lotes...'} ></BarraPesquisa>

        <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon/>}
        sx={{width:'120px'}} onClick={navegarNovoLote}>NOVO</BotaoVariante>
      </Box>

      <Box marginBlockStart={'15px'}>
        <TabelaDados colunas={NomeColunasLotes} linhas={testeLotes} 
        onEditar={testeEditar} onDeletar={testeDeletar} mensagemVazia={'Sem dados de lotes'}></TabelaDados>
      </Box>
    </TelaLayoutBase>
  )
}

