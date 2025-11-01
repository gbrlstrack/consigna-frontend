import api from '../services/api';
const endpoint = "/peca";

export async function listarPecas(page = 0, size = 10, sort = 'id,descricao') {
  return api.get(endpoint, {
    params: { page, size, sort }
  });
}

export function pecaSaida(data) {
  return api.put(`${endpoint}/saidas`, data);
}

export async function editarPeca(id, dados) {
  return api.put(`${endpoint}/${id}`, dados);
}