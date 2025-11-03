import api from './api';

export async function login(usuario, senha) {
    return api.post('/auth/login', {
        login: usuario,
        senha: senha
    });
}

export async function validarToken(token) {
    return api.post('/auth/validar-token', { token })
}

export async function forgotPassword(login) {
    return api.post('/auth/solicitar-login', { login })
}