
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

export const validarDescricao = (descricao) => descricao.trim().length >= 3;

export const validarQuantidade = (quantidade) => {
  const numero = Number(quantidade);
  return !isNaN(numero) && numero > 0;
};

export const validarCodigoDeBarras = (codigo) => {
  if (!codigo) return true; // opcional
  return /^\d+$/.test(codigo);
};

export const validarValor = (valor) => {
  if (!valor) return false;
  const numero = Number(valor.toString().replace(',', '.'));
  return !isNaN(numero) && numero > 0;
};

export const validarMargem = (margem) => {
  if (!margem && margem !== 0) return true; 
  const numero = Number(margem.toString().replace(',', '.'));
  return !isNaN(numero) && numero >= 0;
};

export const calcularValorVenda = (repasse, margem) => {
  const r = parseFloat(repasse.toString().replace(',', '.'));
  const m = parseFloat(margem.toString().replace(',', '.'));
  if (!isNaN(r) && !isNaN(m)) {
    return (r * (1 + m / 100)).toFixed(2);
  }
  return '';
};

export const calcularMargemLucro = (repasse, venda) => {
  const r = parseFloat(repasse.toString().replace(',', '.'));
  const v = parseFloat(venda.toString().replace(',', '.'));
  if (!isNaN(r) && !isNaN(v) && r > 0) {
    return (((v - r) / r) * 100).toFixed(2);
  }
  return '';
};