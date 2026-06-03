export interface ContaBancariaRequest {
    nome: string;
    banco: string;
    tipo: string;
    saldoAtual: number;
}

export interface ContaBancariaResponse {
    id: number;
    nome: string;
    banco: string;
    tipo: string;
    saldoAtual: number;
}

export interface CartaoCreditoRequest{
    nome: string;
    limite: number;
    diaVencimento: number;
    diaFechamento: number;
    contaBancariaId: number;
}

export interface CartaoCreditoResponse {
    id: number;
    nome: string;
    limite: number;
    diaVencimento: number;
    diaFechamento: number;
    contaBancariaId: number;
    contaBancariaNome: string;
}

export interface FaturaRequest {
  mesReferencia: string;
  status: string;
  cartaoCreditoId: number;
}
 
export interface FaturaResponse {
  id: number;
  mesReferencia: string;
  status: string;
  valorTotal: number | null;
  cartaoCreditoId: number;
  cartaoCreditoNome: string;
}
 
export interface TransacaoRequest {
  data: string; // formato: "2025-04-19"
  descricao: string;
  valor: number;
  tipo: string; // ENTRADA | SAIDA
  categoria: string;
  origem: string; // MANUAL | EXTRATO | FATURA
  contaId: number;
  faturaId: number | null;
}
 
export interface TransacaoResponse {
  id: number;
  data: string;
  descricao: string;
  valor: number;
  tipo: string;
  categoria: string;
  origem: string;
  contaId: number;
  contaNome: string;
  faturaId: number | null;
  faturaMesReferencia: string | null;
  cartaoCreditoNome: string | null;
}