import type { ContaBancariaRequest } from "../types";
import api from "./api";

export const listarContas = () => api.get('/api/contas');
export const criarConta = (data: ContaBancariaRequest) => api.post('/api/contas', data);