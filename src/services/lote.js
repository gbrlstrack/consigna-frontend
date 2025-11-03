import api from '../services/api';

const endpoint = "/lote"

export async function listarLotes(page = 0, size = 20, sort = 'id,desc', consignatario) {
    return api.get(`/lote`, {
        params: {
            page,
            size,
            sort,
            consignatario
        }
    })
}

export async function saveLote(data) {
    return api.post(endpoint, data)
}

export async function deleteLote(id) {
    return api.delete(`${endpoint}/${id}`)
}

export async function getLoteById(id) {
    return api.get(`${endpoint}/${id}`)
}

export async function updateLote(id, data) {
    return api.put(`${endpoint}/${id}`, data)
}