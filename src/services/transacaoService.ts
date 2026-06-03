import type { TransacaoRequest } from "../types";
import api from "./api";
 
export const listarTransacoes = () => api.get("/api/transacoes");
export const buscarTransacaoPorId = (id: number) => api.get(`/api/transacoes/${id}`);
export const criarTransacao = (data: TransacaoRequest) => api.post("/api/transacoes", data);
export const deletarTransacao = (id: number) => api.delete(`/api/transacoes/${id}`);