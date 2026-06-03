import type { CartaoCreditoRequest } from "../types";
import api from "./api";

export const criarCartao = (data: CartaoCreditoRequest) => api.post('/api/cartoes', data);

export const listarCartoes = () => api.get('/api/cartoes');

export const buscarCartaoPorId = (id: number) => api.get(`/api/cartoes/${id}`);

export const deletarCartao = (id: number) => api.delete(`/api/cartoes/${id}`);