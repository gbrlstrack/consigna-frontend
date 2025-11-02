import api from './api';

export async function listarCategorias(sort = 'id,nome') {
    return api.get(`/categoria?sort=${sort}`);
} 

export async function cadastrarCategoria(dados) {
    return api.post(`/categoria?`,dados);
}