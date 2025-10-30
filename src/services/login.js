import api from './api';

export async function login(usuario, senha) {
    return api.post('/auth/login', {
        login: usuario,
        senha: senha
    });
}