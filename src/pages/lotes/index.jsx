import { Box, Typography } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import useLote from '../../hooks/useLote';
import { ModalConfirmacao } from '../../components/ModalConfirmacao';

export function TelaLotes() {
  const navegacao = useNavigate();
  const [pesquisa, setPesquisa] = useState("");
  const { destroy, lotesList } = useLote();

  const [abrirModal, setAbrirModal] = useState(false);
  const [loteDeletar, setLoteDeletar] = useState(null);

  const nomeColunasLotes = [
    { key: 'acoes', label: 'AÇÕES', minWidth: 70 },
    { key: 'id', label: 'N° LOTE', minWidth: 60 },
    { key: 'consignatario', label: 'CONSIGNATÁRIO', minWidth: 250 },
    { key: 'status', label: 'STATUS', minWidth: 80 },
    { key: 'dataEntrada', label: 'DATA DE ENTRADA', minWidth: 60 },
    { key: 'dataFechamento', label: 'DATA DE FECHAMENTO', minWidth: 60 }
  ];

  const lotesFiltrados = lotesList?.filter(l =>
    nomeColunasLotes.some(col =>
      String(l[col.key]).toLowerCase().includes(pesquisa.toLowerCase())
    )
  ).map((lote) => ({ ...lote, consignatario: lote.consignatario.nome }));

  const navegarNovoLote = () => {
    navegacao('/novo-lote');
  };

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

        <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon />}
          sx={{ width: '120px' }} onClick={navegarNovoLote}>NOVO</BotaoVariante>
      </Box>

      <Box marginBlockStart={'15px'}>
        <TabelaDados colunas={nomeColunasLotes} linhas={lotesFiltrados}
          onEditar={(lote) => navegacao(`/editar-lote/${lote.id}`)}
          onDeletar={(lote) => { setLoteDeletar(lote); setAbrirModal(true); }}
          mensagemVazia={'Sem dados de lotes'} />
      </Box>

      <ModalConfirmacao open={abrirModal} onClose={() => setAbrirModal(false)}
        onConfirm={handleDeletarLote} titulo="Deletar Lote" mensagem="Deseja deletar este lote?" 
      />
      
    </TelaLayoutBase>
  )
}
