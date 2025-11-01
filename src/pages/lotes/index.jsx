import { Box, Typography } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import { useNavigate } from "react-router-dom";
import { useState,} from "react";
import useLote from '../../hooks/useLote';
import { ModalConfirmacao } from '../../components/ModalConfirmacao';
import { SeletorOrdenacao } from '../../components/SeletorOrdenacao';
import { BotaoFiltros } from '../../components/BotaoFiltros';
import { ModalFiltros } from '../../components/ModalFiltrosLotes';

export function TelaLotes() {

  const [pesquisa, setPesquisa] = useState("");
  const [abrirModal, setAbrirModal] = useState(false);
  const [loteDeletar, setLoteDeletar] = useState(null);
  const [abrirModalFiltros, setAbrirModalFiltros] = useState(false);
  const { destroy, lotesList, page, setPage, size, setSize, totalElements } = useLote();

  const navegacao = useNavigate();

  const nomeColunasLotes = [
    { key: 'acoes', label: 'AÇÕES', minWidth: 70 },
    { key: 'id', label: 'N° LOTE', minWidth: 60 },
    { key: 'consignatario', label: 'CONSIGNATÁRIO', minWidth: 250 },
    { key: 'status', label: 'STATUS', minWidth: 80 },
    { key: 'data_entrada', label: 'DATA DE ENTRADA', minWidth: 60 },
    { key: 'data_fechamento', label: 'DATA DE FECHAMENTO', minWidth: 60 },
    { key: 'valor_total', label:'VALOR TOTAL', minWidth:60}
  ];

  const opcoesOrdenacao = [
    { id: 1, por: "n° lote" },
    { id: 2, por: "Consignatário" },
    { id: 3, por: "Data de entrada" },
    { id: 4, por: "Data de Fechamento" },
  ];

  const [ordenacaoSelecionada, setOrdenacaoSelecionada] = useState(opcoesOrdenacao[2])

  const navegarNovoLote = () => {
    navegacao('/novo-lote');
  };

  /*
  const lotesFiltrados = lotesList?.filter(l =>
    nomeColunasLotes.some(col =>
      String(l[col.key]).toLowerCase().includes(pesquisa.toLowerCase())
    )
  ).map((lote) => ({ ...lote, consignatario: lote.consignatario.nome })) || [];

  const lotesOrdenados = [...lotesFiltrados].sort((a, b) => {
    switch (ordenacaoSelecionada?.id) {
      case 1: 
        return a.id - b.id;
      case 2: 
        return a.consignatario.localeCompare(b.consignatario);
      case 3: 
        return new Date(b.data_entrada) - new Date(a.data_entrada);
      case 4: 
        return new Date(b.data_fechamento) - new Date(a.data_fechamento);
      default:
        return 0;
    }
  }); */

  const handleDeletarLote = () => {
    if (loteDeletar) {
      destroy(loteDeletar.id);
      setLoteDeletar(null);
      setAbrirModal(false);
    }
  };

  return (
    <TelaLayoutBase titulo={'LOTES'} subtitulo={'/ENTRADAS'}>
      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>

        <BarraPesquisa placeholder={'Pesquisar por Lotes...'} value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)} />

        <Box display={'flex'}flexDirection={'row'} gap={3}>

          <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon />}
          sx={{ width: '120px' }} onClick={navegarNovoLote}>NOVO</BotaoVariante>

          <Typography fontStyle={'italic'} display={'flex'} alignItems={'center'} marginInlineEnd={'-15px'}>Ordenar por:</Typography>

          <SeletorOrdenacao por={opcoesOrdenacao} value={ordenacaoSelecionada} onChange={setOrdenacaoSelecionada}/>

          <BotaoFiltros onClick={()=> setAbrirModalFiltros(true)}></BotaoFiltros>

        </Box>

      </Box>

      <Box marginBlockStart={'20px'}>
        <TabelaDados 
          colunas={nomeColunasLotes} 
          linhas={lotesList?.map(lote => ({
            ...lote,
            consignatario: lote.consignatario?.nome ?? '-'
          }))}
          paginacao={true}
          total={totalElements}
          pagina={page}
          setPagina={setPage}
          tamanhoPagina={size}
          setTamanhoPagina={setSize}
          mensagemVazia={'Sem dados de lotes'}
          onVisualizar={(lote) => navegacao(`/visualizar-lote/${lote.id}`)}
          onDeletar={(lote) => { setLoteDeletar(lote); setAbrirModal(true); }} 
        />
      </Box>

      <ModalConfirmacao open={abrirModal} onClose={() => setAbrirModal(false)}
        onConfirm={handleDeletarLote} titulo="Deletar Lote" mensagem="Deseja deletar este lote?" 
      />

      <ModalFiltros open={abrirModalFiltros} onClose={() => setAbrirModalFiltros(false)} onApply={NaN}></ModalFiltros>
      
    </TelaLayoutBase>
  )
}
