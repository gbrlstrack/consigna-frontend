import api from '../services/api';

export async function listarPecas() {
    return api.get("/peca")
}

