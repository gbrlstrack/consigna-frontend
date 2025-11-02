// validacoes.js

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
  if (!codigo) return true; 
  return /^\d+$/.test(codigo);
};

// converte string/number/BRL para number decimal
export const moedaParaNumero = (valor) => {
  if (valor === null || valor === undefined || valor === '') return NaN;
  if (typeof valor === 'number') return valor;

  const str = String(valor).trim();
  if (str === '') return NaN;

  const limpo = str.replace(/\s/g, '').replace(/[R$]/g, '');
  const semMilhar = limpo.replace(/\./g, '').replace(',', '.');

  const numero = Number(semMilhar);
  return isNaN(numero) ? NaN : numero;
};

// exibe como R$ 1.234,56
export const formatarMoedaParaExibicao = (valor) => {
  if (valor === null || valor === undefined || valor === '') return '';
  const numero = typeof valor === 'number' ? valor : moedaParaNumero(valor);
  if (isNaN(numero)) return '';
  return numero.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

export const validarValor = (valor) => {
  if (valor === '' || valor === null || valor === undefined) return false;
  const numero = moedaParaNumero(valor);
  return !isNaN(numero) && numero > 0;
};

export const validarMargem = (margem) => {
  if (margem === '' || margem === null || margem === undefined) return true;
  const numero = parseFloat(margem.toString().replace(',', '.'));
  return !isNaN(numero) && numero >= 0;
};

export const calcularValorVenda = (repasse, margem) => {
  if (repasse === null || repasse === undefined || repasse === '' || margem === '' || margem === null || margem === undefined) return '';
  const r = moedaParaNumero(repasse);
  const m = parseFloat(margem.toString().replace(',', '.'));
  if (!isNaN(r) && !isNaN(m)) {
    return (r * (1 + m / 100)).toFixed(2);
  }
  return '';
};

export const calcularMargemLucro = (repasse, venda) => {
  if (repasse === null || repasse === undefined || repasse === '' || venda === null || venda === undefined || venda === '') return '';
  const r = moedaParaNumero(repasse);
  const v = moedaParaNumero(venda);
  if (!isNaN(r) && !isNaN(v) && r > 0) {
    return (((v - r) / r) * 100).toFixed(2);
  }
  return '';
};
