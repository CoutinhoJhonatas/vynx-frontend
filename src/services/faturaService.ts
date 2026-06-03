import type { FaturaRequest } from "../types";
import api from "./api";
 
export const listarFaturas = () => api.get("/api/faturas");
export const buscarFaturaPorId = (id: number) => api.get(`/api/faturas/${id}`);
export const listarFaturasPorCartao = (cartaoId: number) => api.get(`/api/faturas/cartao/${cartaoId}`);
export const criarFatura = (data: FaturaRequest) => api.post("/api/faturas", data);
export const deletarFatura = (id: number) => api.delete(`/api/faturas/${id}`);