import api from '../services/api';

export async function listarLotes() {
    return api.get("/lote")
}

