
import { Box, Typography } from '@mui/material';
import { TelaLayoutBase } from '../../layouts/TelaLayoutBase';
import { BarraPesquisa } from '../../components/BarraPesquisa';
import { BotaoVariante } from '../../components/BotaoVariante';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { TabelaDados } from '../../components/TabelaDados';
import { SeletorTipoSaida } from '../../components/SeletorTipoSaida';
import { useState, useEffect } from "react";
import { TabelaPecasSaidas } from '../../components/TabelaPecasSaidas';
import { ModalConfirmacao } from '../../components/ModalConfirmacao';
import { listarPecas, pecaSaida } from '../../services/pecas';
import { SeletorOrdenacao } from '../../components/SeletorOrdenacao';

export function TelaSaidas() {

  const [tipos, setTipos] = useState([]);
  const [tipoSelecionado, setTipoSelecionado] = useState(null);
  const [pesquisa, setPesquisa] = useState("");
  const [abrirModal, setAbrirModal] = useState(false);
  const [pecasAdicionadas, setPecasAdicionadas] = useState([]);
  const [pecasDisponiveis, setPecasDisponiveis] = useState([]);

  useEffect(() => {
    listarPecas()
      .then((resp) => {setPecasDisponiveis(resp.data.content) })
      .catch((erro) => console.log(erro));
  }, [])

  useEffect(() => {
    setTipos([
      { id: 1, nome: "Venda" },
      { id: 2, nome: "Retorno" },
    ]);
  }, []);

  const nomeColunasSaidas = [
    { key: 'acoes', label: 'AÇÕES', minWidth: 70 },
    { key: 'descricao', label: 'DESCRIÇÃO', minWidth: 200 },
    { key: 'valorDeVenda', label: 'VALOR', minWidth: 60 },
    { key: 'quantidade', label: 'QTD', minWidth: 60 },
    { key: 'codigo', label: 'CÓDIGO', minWidth: 120 },
    { key: 'valorDeRepasse', label: 'VALOR REPASSE', minWidth: 60 },
    { key: 'ValorMinimo', label: 'VALOR MIN', minWidth: 60 },
    { key: 'loteId', label: 'LOTE', minWidth: 60 },
  ];

  const opcoesOrdenacao = [
    { id: 1, por: "Descrição" },
    { id: 2, por: "Valor de venda" },
    { id: 3, por: "Codigo de barras" },
    { id: 4, por: "n° do lote" },
  ];
  
  const [ordenacaoSelecionada, setOrdenacaoSelecionada] = useState(opcoesOrdenacao[0])

  const valorTotal = pecasAdicionadas.reduce(
    (total, p) => total + p.quantidade * p.valorDeVenda, 0
  );

  const valorTotalFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valorTotal);

  const pecasFiltradas = pecasDisponiveis?.filter(p =>
    nomeColunasSaidas.some(col =>
      String(p[col.key] ?? '').toLowerCase().includes(pesquisa.toLowerCase())
    )
  ) || [];

  const pecasDisponiveisOrdenadas = [...pecasFiltradas].sort((a, b) => {
    switch (ordenacaoSelecionada?.id) {
      case 1: 
        return a.descricao.localeCompare(b.descricao);
      case 2: 
        return a.valorDeVenda - b.valorDeVenda;
      case 3: 
        return String(a.codigo).localeCompare(String(b.codigo));
      case 4: 
        return (a.loteId || 0) - (b.loteId || 0);
      default:
        return 0;
    }
  });

  const adicionarPeca = (peca) => {
    setPecasAdicionadas(prev => {
      const existe = prev.find(p => p.id === peca.id);
      if (existe) {
        return prev.map(p =>
          p.id === peca.id ? { ...p, quantidade: p.quantidade + 1 } : p
        );
      }
      return [...prev, { ...peca, quantidade: 1 }];
    });
  };

  const removerPeca = (peca) => {
    setPecasAdicionadas(prev => prev.filter(p => p.id !== peca.id));
  };

  const limparPecas = () => {
    setPecasAdicionadas([]);
    setTipoSelecionado(null);
    setAbrirModal(false);
  };

  const alterarQtd = (peca, novaQtd, novaQtdStr) => {
    setPecasAdicionadas(prev =>
      prev.map(p => p.id === peca.id ? { ...p, quantidade: novaQtd, quantidadeStr: novaQtdStr } : p)
    );
  };

  const alterarValor = (peca, novoValor, novoValorStr) => {
    setPecasAdicionadas(prev =>
      prev.map(p => p.id === peca.id ? { ...p, valorDeVenda: novoValor, valorDeVendaStr: novoValorStr } : p)
    );
  };

  const handleClickSave = () => {
    const status = tipoSelecionado?.nome === "Retorno" ? "DEVOLVIDO_DONO" : "VENDIDO"
    const data = pecasAdicionadas.map((peca) => ({ id: peca.id, status, quantidade: peca.quantidade }))

    pecaSaida(data).then(() => listarPecas()
      .then((resp) => { setPecasDisponiveis(resp.data) }))
  }

  return (
    <TelaLayoutBase titulo={'SAÍDAS'} subtitulo={'/PEÇAS'}>

      <Box display={'flex'} flexDirection={'column'} gap={'2vh'}>

        <Typography variant='h6' color='corTextoPrimario'>Peças Disponíveis</Typography>

        <Box display={'flex'} flexDirection={'row'} alignItems={'center'} gap={2}>

          <BarraPesquisa placeholder={'Pesquisar por Peças...'} value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}></BarraPesquisa>

          <Typography fontStyle={'italic'} display={'flex'} alignItems={'center'} marginInlineEnd={'-12px'}>Ordenar por:</Typography>   
          <SeletorOrdenacao por={opcoesOrdenacao} value={ordenacaoSelecionada} onChange={setOrdenacaoSelecionada}/>

        </Box>

        <TabelaDados onAdicionar={adicionarPeca} colunas={nomeColunasSaidas} linhas={pecasDisponiveisOrdenadas}
          mensagemVazia={'Sem dados de peças'}></TabelaDados>

      </Box>

      <Box marginBlockStart={'15px'} display={'flex'} flexDirection={'column'} gap={'2vh'}>
        <Typography variant='h6' color='corTextoPrimario'>Carrinho de saída</Typography>

        <TabelaPecasSaidas onAlterarQtd={alterarQtd} onDeletar={removerPeca} colunas={nomeColunasSaidas}
          linhas={pecasAdicionadas} mensagemVazia={'Nenhuma peça adicionada'} onAlterarValor={alterarValor} />

        <Box display={'flex'} flexDirection={'row'} marginBlockEnd={'20px'} justifyContent="space-between">
          <Typography variant='h6' marginBlockStart={'auto'}>Valor Total: {valorTotalFormatado}</Typography>


          <Box display={'flex'} flexDirection={'row'} gap={'3vh'} mr={'40px'}>

            <SeletorTipoSaida tipo={tipos} value={tipoSelecionado} onChange={setTipoSelecionado}></SeletorTipoSaida>

            <BotaoVariante onClick={handleClickSave} variacaoBotao='botaoSalvar' sx={{ width: '100px' }}>SALVAR</BotaoVariante>

            <BotaoVariante variacaoBotao='botaoCancelar' onClick={() => setAbrirModal(true)}
              sx={{ width: '100px' }}>LIMPAR</BotaoVariante>

          </Box>
        </Box>
      </Box>

      <ModalConfirmacao open={abrirModal} onClose={() => setAbrirModal(false)} onConfirm={limparPecas}
        titulo="Confirmar Limpeza" mensagem="Limpar peças adicionadas?"></ModalConfirmacao>

    </TelaLayoutBase>
  )
}