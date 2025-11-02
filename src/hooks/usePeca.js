import { useState, useEffect } from "react";
import { listarPecas, pecaSaida, editarPeca } from "../services/pecas";

const usePeca = () => {
  const [pecasList, setPecasList] = useState([]);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [shouldReload, setShouldReload] = useState(false);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    listarPecas(page, size)
      .then((resp) => {
        setPecasList(resp.data.content || []);
        setTotalElements(resp.data.totalElements || 0);
      })
      .catch(setErro("Erro ao listar peças"))
      .finally(() => setIsLoading(false));
  }, [page, size, shouldReload]);

  const converterDecimal = (v) =>
    v !== null && v !== undefined && v !== "" ? parseFloat(v.toString().replace(",", ".")) : null;

  const normalizarPeca = (p) => ({
    ...p,
    valorDeRepasse: converterDecimal(p.valorDeRepasse),
    valorDeVenda: converterDecimal(p.valorDeVenda),
    valorMinimo: converterDecimal(p.valorMinimo ?? p.valorDeRepasse),
  });

  const salvarSaida = (pecasAdicionadas, tipoSelecionado) => {
    setIsLoading(true);
    const status = tipoSelecionado?.nome === "Retorno" ? "DEVOLVIDO_DONO" : "VENDIDO";

    const data = pecasAdicionadas.map((peca) => ({
      id: peca.id,
      status,
      quantidade: peca.quantidade,
    }));

    return pecaSaida(data)
      .then(() => setShouldReload((prev) => !prev))
      .catch((err) => console.error("Erro ao registrar saída", err))
      .finally(() => setIsLoading(false));
  };

  const editar = (id, dados) => {
    setIsLoading(true);
    return editarPeca(id, normalizarPeca(dados))
      .then(() => setShouldReload((prev) => !prev))
      .catch((err) => console.error("Erro ao editar peça", err))
      .finally(() => setIsLoading(false));
  };

  return {
    pecasList,
    page,
    setPage,
    size,
    setSize,
    totalElements,
    isLoading,
    salvarSaida,
    editar,
    erro,
    setErro,
  };
};

export default usePeca;
