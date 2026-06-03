import { useEffect, useState } from "react";
import { criarTransacao, listarTransacoes } from "../../services/transacaoService";
import { listarContas } from "../../services/contaService";
import { listarCartoes } from "../../services/cartaoService";
import { listarFaturasPorCartao } from "../../services/faturaService";
import type {
  ContaBancariaResponse,
  CartaoCreditoResponse,
  FaturaResponse,
  TransacaoRequest,
  TransacaoResponse,
} from "../../types";

const initialData: TransacaoRequest = {
  data: "",
  descricao: "",
  valor: 0,
  tipo: "",
  categoria: "",
  origem: "",
  contaId: 0,
  faturaId: null,
};

const inputClass = "border border-slate-300 rounded-lg p-2 w-full mb-4";

const TIPO_OPTIONS = [
  { value: "ENTRADA", label: "Entrada" },
  { value: "SAIDA", label: "Saída" },
];

const ORIGEM_OPTIONS = [
  { value: "MANUAL", label: "Manual" },
  { value: "EXTRATO", label: "Extrato" },
  { value: "FATURA", label: "Fatura" },
];

const CATEGORIA_OPTIONS = [
  "Alimentação", "Transporte", "Saúde", "Lazer",
  "Moradia", "Educação", "Vestuário", "Outros",
];

const tipoColor: Record<string, string> = {
  ENTRADA: "text-green-600",
  SAIDA: "text-red-500",
};

export default function Transacoes() {
  const [transacoes, setTransacoes] = useState<TransacaoResponse[]>([]);
  const [contas, setContas] = useState<ContaBancariaResponse[]>([]);
  const [cartoes, setCartoes] = useState<CartaoCreditoResponse[]>([]);
  const [faturas, setFaturas] = useState<FaturaResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<TransacaoRequest>(initialData);

  // Quando a origem muda para FATURA, precisamos do cartão para filtrar faturas
  const [cartaoSelecionadoId, setCartaoSelecionadoId] = useState<number>(0);

  useEffect(() => {
    Promise.all([listarTransacoes(), listarContas(), listarCartoes()])
      .then(([transacoesRes, contasRes, cartoesRes]) => {
        setTransacoes(transacoesRes.data);
        setContas(contasRes.data);
        setCartoes(cartoesRes.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Erro ao carregar dados.");
        setLoading(false);
      });
  }, []);

  // Quando o cartão selecionado muda, busca as faturas daquele cartão
  useEffect(() => {
    if (cartaoSelecionadoId === 0) return;
    listarFaturasPorCartao(cartaoSelecionadoId)
      .then((res) => setFaturas(res.data))
      .catch(() => setFaturas([]));
  }, [cartaoSelecionadoId]);

  const handleOrigemChange = (origem: string) => {
    // Se sair de FATURA, limpa o faturaId e o cartão selecionado
    if (origem !== "FATURA") {
      setCartaoSelecionadoId(0);
      setFaturas([]);
      setData({ ...data, origem, faturaId: null });
    } else {
      setData({ ...data, origem });
    }
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    criarTransacao(data)
      .then((response) => {
        setTransacoes([...transacoes, response.data]);
        setData(initialData);
        setCartaoSelecionadoId(0);
      })
      .catch(() => setError("Erro ao criar transação."));
  };

  return (
    <section className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-6 text-center">
        Transações
      </h1>

      {loading ? (
        <p className="text-center text-slate-500">Carregando transações...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <>
          {/* Lista de transações */}
          {transacoes.length === 0 ? (
            <p className="text-center text-slate-500 mb-6">Nenhuma transação encontrada.</p>
          ) : (
            <div className="bg-white rounded-xl shadow mb-8 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-600 uppercase text-xs">
                  <tr>
                    <th className="p-4 text-left">Data</th>
                    <th className="p-4 text-left">Descrição</th>
                    <th className="p-4 text-left">Categoria</th>
                    <th className="p-4 text-left">Conta</th>
                    <th className="p-4 text-left">Origem</th>
                    <th className="p-4 text-right">Valor</th>
                  </tr>
                </thead>
                <tbody>
                  {transacoes.map((t, index) => (
                    <tr key={t.id} className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="p-4 text-slate-500">{t.data}</td>
                      <td className="p-4 font-medium text-slate-800">{t.descricao}</td>
                      <td className="p-4 text-slate-500">{t.categoria}</td>
                      <td className="p-4 text-slate-500">{t.contaNome}</td>
                      <td className="p-4 text-slate-500">{t.origem}</td>
                      <td className={`p-4 text-right font-bold ${tipoColor[t.tipo] ?? ""}`}>
                        {t.tipo === "SAIDA" ? "-" : "+"}R$ {t.valor.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Formulário */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Nova Transação</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Data</label>
                <input
                  className={inputClass}
                  type="date"
                  value={data.data}
                  onChange={(e) => setData({ ...data, data: e.target.value })}
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Descrição</label>
                <input
                  className={inputClass}
                  type="text"
                  value={data.descricao}
                  onChange={(e) => setData({ ...data, descricao: e.target.value })}
                  placeholder="Ex: Supermercado"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Valor</label>
                <input
                  className={inputClass}
                  type="number"
                  step="0.01"
                  value={data.valor}
                  onChange={(e) => setData({ ...data, valor: parseFloat(e.target.value) })}
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Tipo</label>
                <select
                  className={inputClass}
                  value={data.tipo}
                  onChange={(e) => setData({ ...data, tipo: e.target.value })}
                  required
                >
                  <option value="" disabled>Selecione</option>
                  {TIPO_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Categoria</label>
                <select
                  className={inputClass}
                  value={data.categoria}
                  onChange={(e) => setData({ ...data, categoria: e.target.value })}
                  required
                >
                  <option value="" disabled>Selecione</option>
                  {CATEGORIA_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Conta</label>
                <select
                  className={inputClass}
                  value={data.contaId}
                  onChange={(e) => setData({ ...data, contaId: parseInt(e.target.value) })}
                  required
                >
                  <option value={0} disabled>Selecione a conta</option>
                  {contas.map((conta) => (
                    <option key={conta.id} value={conta.id}>{conta.nome}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Origem</label>
                <select
                  className={inputClass}
                  value={data.origem}
                  onChange={(e) => handleOrigemChange(e.target.value)}
                  required
                >
                  <option value="" disabled>Selecione</option>
                  {ORIGEM_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              {/* Campos de fatura — só aparecem quando origem é FATURA */}
              {data.origem === "FATURA" && (
                <>
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-slate-600 mb-1">Cartão</label>
                    <select
                      className={inputClass}
                      value={cartaoSelecionadoId}
                      onChange={(e) => {
                        setCartaoSelecionadoId(parseInt(e.target.value));
                        setData({ ...data, faturaId: null });
                      }}
                    >
                      <option value={0} disabled>Selecione o cartão</option>
                      {cartoes.map((cartao) => (
                        <option key={cartao.id} value={cartao.id}>{cartao.nome}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-slate-600 mb-1">Fatura</label>
                    <select
                      className={inputClass}
                      value={data.faturaId ?? 0}
                      onChange={(e) => setData({ ...data, faturaId: parseInt(e.target.value) })}
                      disabled={cartaoSelecionadoId === 0}
                    >
                      <option value={0} disabled>
                        {cartaoSelecionadoId === 0 ? "Selecione um cartão primeiro" : "Selecione a fatura"}
                      </option>
                      {faturas.map((fatura) => (
                        <option key={fatura.id} value={fatura.id}>
                          {fatura.mesReferencia} — {fatura.cartaoCreditoNome}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div className="col-span-2 flex justify-end">
                <button
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                  type="submit"
                >
                  Adicionar Transação
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </section>
  );
}