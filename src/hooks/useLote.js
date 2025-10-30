import { useEffect, useState } from "react";
import { saveLote, deleteLote, listarLotes } from "../services/lote";
import { useNavigate } from "react-router-dom";

const useLote = () => {
    const [lotesList, setLotesList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [shouldReload, setShouldReload] = useState(false);
    const navegacao = useNavigate();

    useEffect(() => {
        setIsLoading(true);
        listarLotes()
            .then((response) => setLotesList(response.data.content))
            .catch((error) => console.error("Erro ao buscar lotes:", error))
            .finally(() => setIsLoading(false));
    }, [shouldReload]);

    const save = (loteData) => {
        setIsLoading(true);
        saveLote(loteData)
            .then(() => {
                setShouldReload((prev) => !prev)
                navegacao('/lotes')
            })
            .catch((error) => console.error("Erro ao salvar lote:", error))
            .finally(() => setIsLoading(false));
    };

    const destroy = (id) => {
        setIsLoading(true);
        deleteLote(id)
            .then(() => setShouldReload((prev) => !prev))
            .catch((error) => console.error("Erro ao deletar lote:", error))
            .finally(() => setIsLoading(false));
    }

    return { lotesList, isLoading, save, destroy };
};

export default useLote;