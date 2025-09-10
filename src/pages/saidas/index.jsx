
import { Box, Typography } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import { SeletorTipoSaida } from '../../components/SeletorTipoSaida';
import { useState, useEffect } from "react";

export function TelaSaidas() {

  const [tipos, setTipos] = useState([]);
  const [tipoSelecionado, setTipoSelecionado] = useState(null);
  let valorTotal = 5;

  useEffect(() => {
      setTipos([
      { id: 1, nome: "Venda" },
      { id: 2, nome: "Retorno" },
      ]);
  }, []);

  const NomeColunasSaidas = [
    { key: 'descricao', label: 'DESCRIÇÃO', minWidth: 200 },
    { key: 'valor', label: 'VALOR', minWidth: 60 },
    { key: 'quantidade', label: 'QTD', minWidth: 60 },
    { key: 'codigo', label: 'CÓDIGO', minWidth: 120 },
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

        <TabelaDados onAdicionar={testeAdicionar} colunas={NomeColunasSaidas} linhas={dadosSaidas}
        mensagemVazia={'Sem dados de peças'}></TabelaDados>

      </Box>

      <Box marginBlockStart={'15px'} display={'flex'} flexDirection={'column'} gap={'2vh'}>
        <Typography variant='h6' color='corTextoPrimario'>Registro da Saída</Typography>

        <TabelaDados onDeletar={testeAdicionar} colunas={NomeColunasSaidas} linhas={dadosSaidas}
        mensagemVazia={'Nenhuma peça adicionada'}></TabelaDados>

        <Box display={'flex'} flexDirection={'row'} marginBlockEnd={'20px'} justifyContent="space-between">
            <Typography variant='h6' marginBlockStart={'auto'}>Valor Total: R${valorTotal}</Typography>
            

            <Box display={'flex'} flexDirection={'row'} gap={'3vh'} mr={'40px'}>
                <SeletorTipoSaida tipo={tipos} value={tipoSelecionado} onChange={setTipoSelecionado}></SeletorTipoSaida>
                <BotaoVariante variacaoBotao='botaoSalvar' sx={{width: '100px'}}>SALVAR</BotaoVariante>
                <BotaoVariante variacaoBotao='botaoCancelar' sx={{width: '100px'}}>LIMPAR</BotaoVariante>
            </Box>
        </Box>
      </Box>
      
    </TelaLayoutBase>
  )
}

