
export const validarNome = (nome) => nome.trim().length >= 3;

export const validarDocumento = (documento, tipo) => {
  const somenteNumeros = documento.replace(/\D/g, "");
  if (tipo === "cpf") return somenteNumeros.length === 11;
  if (tipo === "cnpj") return somenteNumeros.length === 14;
  return false;
};

export const validarTelefone = (telefone) => {
  const numeros = telefone.replace(/\D/g, "");
  return numeros.length >= 10 && numeros.length <= 11; 
};

export const validarEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
