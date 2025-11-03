import { useEffect, useState } from "react";
import { saveLote, deleteLote, listarLotes } from "../services/lote";
import { useNavigate } from "react-router-dom";

const useLote = () => {
  const [lotesList, setLotesList] = useState([]);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [shouldReload, setShouldReload] = useState(false);
  const [erro, setErro] = useState('');
  const [searchTerm, setSearchTerm] = useState("");

  const navegacao = useNavigate();

  useEffect(() => {
    setIsLoading(true);
    listarLotes(page, size, 'id,desc', searchTerm)
      .then((response) => {
        setLotesList(response.data.content);
        setTotalElements(response.data.totalElements);
      })
      .catch(() => setErro('erro ao carregar lotes'))
      .finally(() => setIsLoading(false));
  }, [page, size, shouldReload, searchTerm]);

  const search = (valor) => {
    setPage(0);
    setSearchTerm(valor);
  };

  const converterDecimal = (v) => v !== null && v !== undefined && v !== '' ? parseFloat(v.toString().replace(",", ".")) : null;

  const normalizarPeca = (p) => ({
    ...p,
    valorDeRepasse: converterDecimal(p.valorDeRepasse),
    margem_lucro: converterDecimal(p.margem_lucro),
    valorDeVenda: converterDecimal(p.valorDeVenda),
    valorMinimo: converterDecimal(p.valorMinimo ?? p.valorDeRepasse)
  });

  const save = (loteData) => {
    setIsLoading(true);
    const loteNormalizado = {
        ...loteData,
        pecas: loteData.pecas.map(normalizarPeca)
    };
    saveLote(loteNormalizado)
      .then(() => {
        setShouldReload(prev => !prev);
        navegacao('/lotes');
      })
      .catch((error) => console.error("Erro ao salvar lote:", error))
      .finally(() => setIsLoading(false));
  };

  
  const destroy = (id) => {
    setIsLoading(true);
    deleteLote(id)
      .then(() => setShouldReload(prev => !prev))
      .catch((error) => console.error("Erro ao deletar lote:", error))
      .finally(() => setIsLoading(false));
  };

  return {
    lotesList,
    page, setPage,
    size, setSize,
    totalElements,
    isLoading,
    save,
    destroy,
    erro,
    setErro,
    search
  };
};

export default useLote;
