
import { Box, Typography } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';


export function TelaSaidas() {

  const NomeColunasSaidas = [
    { key: 'descricao', label: 'DESCRICAO', minWidth: 200 },
    { key: 'valor', label: 'VALOR', minWidth: 60 },
    { key: 'quantidade', label: 'QTD', minWidth: 60 },
    { key: 'codigo', label: 'CODIGO', minWidth: 120 },
    { key: 'repasse', label: 'VALOR REPASSE', minWidth: 60 },
    { key: 'lote', label: 'LOTE', minWidth: 60 },
  ];

  const dadosSaidas = [
    
  ]

  const testeAdicionar = (supplier) => {
    console.log('Editando:', supplier);
    alert(`Editar Lote: ${supplier.name}`);
  };

  return (
    <TelaLayoutBase titulo={'SAÍDAS'} subtitulo={'/PEÇAS'}>
      <Box display={'flex'} flexDirection={'column'} gap={'2vh'}>

        <Typography variant='h6' color='corTextoPrimario'>Peças Disponíveis</Typography>
      
        <BarraPesquisa placeholder={'Pesquisar por Peças...'} ></BarraPesquisa>

        <TabelaDados onAdicionar={testeAdicionar} colunas={NomeColunasSaidas} linhas={dadosSaidas}></TabelaDados>

      </Box>

      <Box marginBlockStart={'15px'}>
        
      </Box>
      
    </TelaLayoutBase>
  )
}

