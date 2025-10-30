import api from './api';

export async function listarConsignatarios(page = 0, size = 10, sort = "nome,asc") {
  return api.get(`/consignatario?page=${page}&size=${size}&sort=${sort}`);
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
