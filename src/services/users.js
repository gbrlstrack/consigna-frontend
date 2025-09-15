import api from "./api"

const endpoint = '/usuario'

function createUser(data) {
    return api.post(endpoint, data)
}

function updateUser(id, data) {
    return api.put(`${endpoint}/${id}`, data)
}

function deleteUser(id) {
    return api.delete(`${endpoint}/${id}`)
}

function getUsers() {
    return api.get(endpoint)
}

export { createUser, deleteUser, updateUser, getUsers }