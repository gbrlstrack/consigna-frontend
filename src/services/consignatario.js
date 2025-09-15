import api from './api';

export async function listarConsignatarios() {
    return api.get("/consignatario")
}

export async function deletarConsignatario(id) {
  return await api.delete(`/consignatario/${id}`);
}


