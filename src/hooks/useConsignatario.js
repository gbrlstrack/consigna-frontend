import { useState, useEffect, useCallback } from "react";
import { listarConsignatarios, cadastrarConsignatario, editarConsignatario, deletarConsignatario } from "../services/consignatario";

export default function useConsignatarios() {

  const [consignatarios, setConsignatarios] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [erro, setErro] = useState(null);

  const [pagina, setPagina] = useState(0);
  const [tamanhoPagina, setTamanhoPagina] = useState(10);
  const [totalElementos, setTotalElementos] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  const carregar = useCallback(() => {
    setIsLoading(true);
    
    listarConsignatarios(pagina, tamanhoPagina, "nome,asc", searchTerm)
      .then((resp) => {
        setConsignatarios(resp.data.content);
        setTotalElementos(resp.data.totalElements);
      })
      .catch((e) => setErro("Erro ao carregar consignatários:", e))
      .finally(() => setIsLoading(false));

  }, [pagina, tamanhoPagina, searchTerm]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const search = (valor) => {
    setPagina(0);
    setSearchTerm(valor);
  };

  const save = async (dados) => {
    setIsLoading(true);
    try {
      await cadastrarConsignatario(dados);
      carregar();
    } catch (e) {
      setErro("Erro ao salvar consignatário:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const update = async (id, dados) => {
    setIsLoading(true);
    try {
      await editarConsignatario(id, dados);
      carregar();
    } catch (e) {
      setErro("Erro ao editar consignatário:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const destroy = async (id) => {
    setIsLoading(true);
    try {
      await deletarConsignatario(id);
      carregar();
    } catch (e) {
      setErro("Erro ao deletar consignatário:", e);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    consignatarios,
    pagina,
    tamanhoPagina,
    totalElementos,
    setPagina,
    setTamanhoPagina,
    search,
    save,
    update,
    destroy,
    erro,
    setErro,
    isLoading
  };
}
