
import { Box, Typography } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { deleteLote, listarLotes } from '../../services/lote';

export function TelaLotes() {

  const navegacao = useNavigate();
  const [pesquisa, setPesquisa] = useState("");
  const [lotes, setLotes] = useState([]);

  useEffect(() => {
    listarLotes()
      .then((resp) => { setLotes(resp.data) })
      .catch((erro) => console.log(erro));
  }, [])

  const nomeColunasLotes = [
    { key: 'id', label: 'N° LOTE', minWidth: 60 },
    { key: 'consignatario', label: 'CONSIGNATÁRIO', minWidth: 250 },
    { key: 'status', label: 'STATUS', minWidth: 80 },
    { key: 'dataEntrada', label: 'DATA DE ENTRADA', minWidth: 60 },
    { key: 'dataFechamento', label: 'DATA DE FECHAMENTO', minWidth: 60 }
  ];

  const testeEditar = () => {
  };

  const handleClickDelete = (lote) => {
    deleteLote(lote.id)
  };

  const lotesFiltrados = lotes.filter(l =>
    nomeColunasLotes.some(col =>
      String(l[col.key]).toLowerCase().includes(pesquisa.toLowerCase())
    )
  ).map((lote) => ({ ...lote, consignatario: lote.consignatario.nome }));

  const navegarNovoLote = () => {
    navegacao('/novo-lote');
  }

  return (
    <TelaLayoutBase titulo={'LOTES'} subtitulo={'/ENTRADAS'}>
      <Box display={'flex'} flexDirection={'column'} gap={'4vh'}>

        <BarraPesquisa placeholder={'Pesquisar por Lotes...'} value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}></BarraPesquisa>

        <BotaoVariante variacaoBotao='botaoPadrao' startIcon={<AddCircleOutlineIcon />}
          sx={{ width: '120px' }} onClick={navegarNovoLote}>NOVO</BotaoVariante>
      </Box>

      <Box marginBlockStart={'15px'}>
        <TabelaDados colunas={nomeColunasLotes} linhas={lotesFiltrados}
          onEditar={testeEditar} onDeletar={handleClickDelete} mensagemVazia={'Sem dados de lotes'}></TabelaDados>
      </Box>
    </TelaLayoutBase>
  )
}

