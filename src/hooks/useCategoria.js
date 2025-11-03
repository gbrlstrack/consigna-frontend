import {listarCategorias, cadastrarCategoria} from '../services/categoria';
import { useState } from 'react';
import { useCallback } from 'react';

const useCategoria = () => {

    const[categoriasList, setCategoriasList] = useState([]);

    const carregar = useCallback(() => {
        listarCategorias()
        .then((response) => {
            const ordenado = response.data.content.sort((a, b) =>
                a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' })
            );
            setCategoriasList(ordenado);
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