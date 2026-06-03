import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import api from "../../services/api";

interface ResumoMes {
  mes: string;
  totalEntradas: number;
  totalSaidas: number;
}

interface DashboardData {
  saldoTotalContas: number;
  totalEntradas: number;
  totalSaidas: number;
  saldoMes: number;
  transacoesPorMes: ResumoMes[];
}

const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const formatMes = (mes: string) => {
  const [ano, m] = mes.split("-");
  const nomes = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
  return `${nomes[parseInt(m) - 1]}/${ano.slice(2)}`;
};

const getCurrentMes = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

const cards = [
  { key: "saldoTotalContas", label: "Saldo Total das Contas", color: "text-slate-800" },
  { key: "totalEntradas",    label: "Entradas do Mês",        color: "text-green-600"  },
  { key: "totalSaidas",      label: "Saídas do Mês",          color: "text-red-500"    },
  { key: "saldoMes",         label: "Saldo do Mês",           color: "text-blue-600"   },
] as const;

export default function Dashboard() {
  const [mes, setMes] = useState(getCurrentMes());
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    api
      .get(`/api/dashboard?mes=${mes}`, { signal: controller.signal })
      .then((res) => {
        if (!cancelled) {
          setData(res.data);
          setLoading(false);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Erro ao carregar dados do dashboard.");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [mes]);

  const navegarMes = (direcao: number) => {
    const [ano, m] = mes.split("-").map(Number);
    const d = new Date(ano, m - 1 + direcao);
    const novoMes = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    setMes(novoMes);
    setLoading(true);
    setError(null);
  };

  return (
    <section className="max-w-6xl mx-auto">
      {/* Navegação de mês */}
      <div className="flex items-center justify-center gap-6 mb-8">
        <button
          onClick={() => navegarMes(-1)}
          className="p-2 rounded-lg hover:bg-slate-200 text-slate-600 font-bold text-lg"
        >
          ‹
        </button>
        <h1 className="text-2xl font-bold text-slate-800 w-36 text-center">
          {formatMes(mes)}
        </h1>
        <button
          onClick={() => navegarMes(1)}
          className="p-2 rounded-lg hover:bg-slate-200 text-slate-600 font-bold text-lg"
        >
          ›
        </button>
      </div>

      {loading ? (
        <p className="text-center text-slate-500">Carregando...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : data ? (
        <>
          {/* Cards de resumo */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {cards.map(({ key, label, color }) => (
              <div key={key} className="bg-white rounded-xl shadow p-6 flex flex-col gap-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                  {label}
                </span>
                <span className={`text-2xl font-bold ${color}`}>
                  {formatCurrency(data[key])}
                </span>
              </div>
            ))}
          </div>

          {/* Gráfico de barras */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-bold text-slate-700 mb-6">
              Entradas vs Saídas — últimos 6 meses
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={data.transacoesPorMes.map((t) => ({
                  ...t,
                  mes: formatMes(t.mes),
                }))}
                margin={{ top: 0, right: 0, left: 20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                <YAxis
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                  tickFormatter={(v: number) => `R$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(value) => formatCurrency(Number(value))}
                  contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                />
                <Legend />
                <Bar dataKey="totalEntradas" name="Entradas" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="totalSaidas"   name="Saídas"   fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : null}
    </section>
  );
}