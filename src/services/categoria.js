import api from './api';

export async function listarCategorias(sort = 'id,nome') {
    return api.get(`/categoria?sort=${sort}`);
} 

export async function cadastrarCategoria(dados) {
    const nomeCodificado = encodeURIComponent(dados.nome);
    return api.post(`/categoria?nome=${nomeCodificado}`);
}