import { Box, Typography } from "@mui/material";
import { TelaLayoutBase } from "../../layouts/TelaLayoutBase";
import { BarraPesquisa } from "../../components/BarraPesquisa";
import { BotaoVariante } from "../../components/BotaoVariante";
import { TabelaDados } from "../../components/TabelaDados";
import { TabelaPecasSaidas } from "../../components/TabelaPecasSaidas";
import { ModalConfirmacao } from "../../components/ModalConfirmacao";
import { SeletorTipoSaida } from "../../components/SeletorTipoSaida";
import { SeletorOrdenacao } from "../../components/SeletorOrdenacao";
import { useState, useMemo } from "react";
import usePeca from "../../hooks/usePeca";
import { ModalErro } from "../../components/ModalErro";
import { ErrorOutline } from "@mui/icons-material";

export function TelaSaidas() {
  const {
    pecasList,
    page,
    setPage,
    size,
    setSize,
    totalElements,
    isLoading,
    salvarSaida,
    erro, setErro
  } = usePeca();

  const [tipos] = useState([
    { id: 1, nome: "Venda" },
    { id: 2, nome: "Retorno" },
  ]);

  const [tipoSelecionado, setTipoSelecionado] = useState(null);
  const [pesquisa, setPesquisa] = useState("");
  const [abrirModal, setAbrirModal] = useState(false);
  const [pecasAdicionadas, setPecasAdicionadas] = useState([]);
  const [ordenacaoSelecionada, setOrdenacaoSelecionada] = useState({
    id: 1,
    por: "Descrição",
  });

  const nomeColunasSaidas = [
    { key: "acoes", label: "AÇÕES", minWidth: 70 },
    { key: "descricao", label: "DESCRIÇÃO", minWidth: 200 },
    { key: "valorDeVenda", label: "VALOR", minWidth: 60 },
    { key: "quantidade", label: "QTD", minWidth: 60 },
    { key: "codigo", label: "CÓDIGO", minWidth: 120 },
    { key: "valorDeRepasse", label: "VALOR REPASSE", minWidth: 60 },
    { key: "valorMinimo", label: "VALOR MIN", minWidth: 60 },
    { key: "loteId", label: "LOTE", minWidth: 60 },
  ];

  const opcoesOrdenacao = [
    { id: 1, por: "Descrição" },
    { id: 2, por: "Valor de venda" },
    { id: 3, por: "Codigo de barras" },
    { id: 4, por: "n° do lote" },
  ];

  const valorTotal = useMemo(
    () =>
      pecasAdicionadas.reduce(
        (total, p) => total + p.quantidade * p.valorDeVenda,
        0
      ),
    [pecasAdicionadas]
  );

  const valorTotalFormatado = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valorTotal);

  /*
  const pecasDisponiveisOrdenadas = useMemo(() => {
    const filtradas = pecasList.filter((p) =>
      nomeColunasSaidas.some((col) =>
        String(p[col.key] ?? "")
          .toLowerCase()
          .includes(pesquisa.toLowerCase())
      )
    );

    return filtradas.sort((a, b) => {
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
  }, [pecasList, pesquisa, ordenacaoSelecionada]); */

  const adicionarPeca = (peca) => {
    setPecasAdicionadas((prev) => {
      const existe = prev.find((p) => p.id === peca.id);
      if (existe) return prev.map((p) => (p.id === peca.id ? { ...p, quantidade: p.quantidade + 1 } : p));
      return [...prev, { ...peca, quantidade: 1 }];
    });
  };

  const removerPeca = (peca) =>
    setPecasAdicionadas((prev) => prev.filter((p) => p.id !== peca.id));

  const alterarQtd = (peca, novaQtd, novaQtdStr) =>
    setPecasAdicionadas((prev) =>
      prev.map((p) =>
        p.id === peca.id ? { ...p, quantidade: novaQtd, quantidadeStr: novaQtdStr } : p
      )
    );

  const alterarValor = (peca, novoValor, novoValorStr) =>
    setPecasAdicionadas((prev) =>
      prev.map((p) =>
        p.id === peca.id ? { ...p, valorDeVenda: novoValor, valorDeVendaStr: novoValorStr } : p
      )
    );

  const limparPecas = () => {
    setPecasAdicionadas([]);
    setTipoSelecionado(null);
    setAbrirModal(false);
  };

  const handleClickSave = () => {
    salvarSaida(pecasAdicionadas, tipoSelecionado).then(() => limparPecas());
  };

  return (
    <TelaLayoutBase titulo={"SAÍDAS"} subtitulo={"/PEÇAS"}>
      <Box display={"flex"} flexDirection={"column"} gap={"2vh"}>
        <Typography variant="h6" color="corTextoPrimario">
          Peças Disponíveis
        </Typography>

        <Box display={"flex"} flexDirection={"row"} alignItems={"center"} gap={2}>
          <BarraPesquisa
            placeholder={"Pesquisar por Peças..."}
            value={pesquisa}
            onChange={(e) => setPesquisa(e.target.value)}
          />

          <Typography fontStyle={"italic"} display={"flex"} alignItems={"center"} marginInlineEnd={"-12px"}>
            Ordenar por:
          </Typography>
          <SeletorOrdenacao
            por={opcoesOrdenacao}
            value={ordenacaoSelecionada}
            onChange={setOrdenacaoSelecionada}
          />
        </Box>

        <TabelaDados
          colunas={nomeColunasSaidas}
          linhas={pecasList}
          paginacao={true}
          total={totalElements}
          pagina={page}
          setPagina={setPage}
          tamanhoPagina={size}
          setTamanhoPagina={setSize}
          onAdicionar={adicionarPeca}
          mensagemVazia={"Sem dados de peças"}
          isLoading={isLoading}
        />
      </Box>

      <Box marginBlockStart={"15px"} display={"flex"} flexDirection={"column"} gap={"2vh"}>
        <Typography variant="h6" color="corTextoPrimario">
          Carrinho de saída
        </Typography>

        <TabelaPecasSaidas
          onAlterarQtd={alterarQtd}
          onDeletar={removerPeca}
          colunas={nomeColunasSaidas}
          linhas={pecasAdicionadas}
          mensagemVazia={"Nenhuma peça adicionada"}
          onAlterarValor={alterarValor}
        />

        <Box display={"flex"} flexDirection={"row"} marginBlockEnd={"20px"} justifyContent="space-between">
          <Typography variant="h6" marginBlockStart={"auto"}>
            Valor Total: {valorTotalFormatado}
          </Typography>

          <Box display={"flex"} flexDirection={"row"} gap={"3vh"} mr={"40px"}>
            <SeletorTipoSaida tipo={tipos} value={tipoSelecionado} onChange={setTipoSelecionado} />

            <BotaoVariante onClick={handleClickSave} variacaoBotao="botaoSalvar" sx={{ width: "100px" }}>
              SALVAR
            </BotaoVariante>

            <BotaoVariante
              variacaoBotao="botaoCancelar"
              onClick={() => setAbrirModal(true)}
              sx={{ width: "100px" }}
            >
              LIMPAR
            </BotaoVariante>
          </Box>
        </Box>
      </Box>

      <ModalConfirmacao
        open={abrirModal}
        onClose={() => setAbrirModal(false)}
        onConfirm={limparPecas}
        titulo="Confirmar Limpeza"
        mensagem="Limpar peças adicionadas?"
      />

      <ModalErro open={!!erro} onClose={()=>setErro(null)} titulo={"ERRO"} mensagem={erro}></ModalErro>

    </TelaLayoutBase>
  );
}
