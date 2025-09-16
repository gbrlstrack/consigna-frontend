import api from '../services/api';
const endpoint = "/peca"
export async function listarPecas() {
    return api.get(endpoint)
}

function pecaSaida(data) {
    return api.put(`${endpoint}/saidas`, data)
}

export { pecaSaida }