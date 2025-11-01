import {listarCategorias, cadastrarCategoria} from '../services/categoria';
import { useState } from 'react';
import { useCallback } from 'react';

const useCategoria = () => {

    const[categoriasList, setCategoriasList] = useState([]);

    const carregar = useCallback(() => {
        listarCategorias()
        .then((response) => {
            setCategoriasList(response.data.content);
        })    
        .catch((error) => console.error("Erro ao buscar categorias:", error));
    }, []);

    const save = async (dados) => {
        try {
            await cadastrarCategoria(dados);
            carregar();
        } catch (e) {
            console.log("Erro ao salvar categoria:", e);
        }
    };

    return{carregar, save, categoriasList};
}

export default useCategoria;