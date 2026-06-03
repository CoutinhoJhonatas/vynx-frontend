import { useEffect, useState } from "react";
import { criarFatura, listarFaturas } from "../../services/faturaService";
import { listarCartoes } from "../../services/cartaoService";
import type {
  CartaoCreditoResponse,
  FaturaRequest,
  FaturaResponse,
} from "../../types";

const initialData: FaturaRequest = {
  mesReferencia: "",
  status: "",
  cartaoCreditoId: 0,
};

const inputClass = "border border-slate-300 rounded-lg p-2 w-full mb-4";

const STATUS_OPTIONS = [
  { value: "ABERTA", label: "Aberta" },
  { value: "FECHADA", label: "Fechada" },
  { value: "PAGA", label: "Paga" },
];

const statusColor: Record<string, string> = {
  ABERTA: "bg-yellow-100 text-yellow-800",
  FECHADA: "bg-blue-100 text-blue-800",
  PAGA: "bg-green-100 text-green-800",
};

export default function Faturas() {
  const [faturas, setFaturas] = useState<FaturaResponse[]>([]);
  const [cartoes, setCartoes] = useState<CartaoCreditoResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<FaturaRequest>(initialData);

  useEffect(() => {
    Promise.all([listarFaturas(), listarCartoes()])
      .then(([faturasRes, cartoesRes]) => {
        setFaturas(faturasRes.data);
        setCartoes(cartoesRes.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Erro ao carregar dados.");
        setLoading(false);
      });
  }, []);

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    criarFatura(data)
      .then((response) => {
        setFaturas([...faturas, response.data]);
        setData(initialData);
      })
      .catch(() => setError("Erro ao criar fatura."));
  };

  return (
    <section className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-6 text-center">
        Faturas
      </h1>

      {loading ? (
        <p className="text-center text-slate-500">Carregando faturas...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <>
          {faturas.length === 0 ? (
            <p className="text-center text-slate-500 mb-6">
              Nenhuma fatura encontrada.
            </p>
          ) : (
            <div className="grid grid-cols-3 gap-4 mb-8">
              {faturas.map((fatura) => (
                <div
                  key={fatura.id}
                  className="bg-white rounded-xl shadow p-6 flex flex-col gap-3 border-t-4 border-purple-500"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-800">
                      {fatura.cartaoCreditoNome}
                    </h3>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColor[fatura.status] ?? "bg-slate-100 text-slate-600"}`}
                    >
                      {fatura.status}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-slate-800">
                    {fatura.valorTotal != null
                      ? `R$ ${fatura.valorTotal.toFixed(2)}`
                      : "Sem lançamentos"}
                  </p>
                  <p className="text-sm text-slate-500">
                    <span className="font-medium text-slate-600">Ref:</span> {fatura.mesReferencia}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6">
              Nova Fatura
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">
                  Mês de referência
                </label>
                <input
                  className={inputClass}
                  type="month"
                  value={data.mesReferencia}
                  onChange={(e) =>
                    setData({ ...data, mesReferencia: e.target.value })
                  }
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">
                  Status
                </label>
                <select
                  className={inputClass}
                  value={data.status}
                  onChange={(e) => setData({ ...data, status: e.target.value })}
                  required
                >
                  <option value="" disabled>
                    Selecione o status
                  </option>
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col col-span-2">
                <label className="text-sm font-medium text-slate-600 mb-1">
                  Cartão de Crédito
                </label>
                <select
                  className={inputClass}
                  value={data.cartaoCreditoId}
                  onChange={(e) =>
                    setData({
                      ...data,
                      cartaoCreditoId: parseInt(e.target.value),
                    })
                  }
                  required
                >
                  <option value={0} disabled>
                    Selecione o cartão
                  </option>
                  {cartoes.map((cartao) => (
                    <option key={cartao.id} value={cartao.id}>
                      {cartao.nome}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-2 flex justify-end">
                <button
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 cursor-pointer"
                  type="submit"
                >
                  Criar Fatura
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </section>
  );
}
