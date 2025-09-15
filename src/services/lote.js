import api from '../services/api';

const endpoint = "/lote"

export async function listarLotes() {
    return api.get(endpoint)
}

export async function saveLote(data) {
    return api.post(endpoint, data)
}

export async function deleteLote(id) {
    return api.delete(`${endpoint}/${id}`)
}