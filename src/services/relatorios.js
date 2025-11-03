import api from "./api"

const endpoint = '/relatorios'

const gerarRlatorioUltimoLote = () => {
    return api.post(`${endpoint}/ultimo-lote/enviar-email`)
}

export { gerarRlatorioUltimoLote }