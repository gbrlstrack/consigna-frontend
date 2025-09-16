import api from '../services/api';
const endpoint = "/peca"

export async function listarPecas() {
    return api.get(endpoint)
}

function pecaSaida(data) {
    return api.put(`${endpoint}/saidas`, data)
}

export async function editarPeca(id, dados) {
  return api.put(`/peca/${id}`, dados);
}

export { pecaSaida }