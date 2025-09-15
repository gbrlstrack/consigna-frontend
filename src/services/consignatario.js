import api from './api';

export async function listarConsignatarios() {
  return api.get("/consignatario")
}

export async function deletarConsignatario(id) {
  return await api.delete(`/consignatario/${id}`);
}

export async function cadastrarConsignatario(dados) {
  return api.post('/consignatario', dados);
}

export async function editarConsignatario(id, dados) {
  return api.put(`/consignatario/${id}`, dados);
}
