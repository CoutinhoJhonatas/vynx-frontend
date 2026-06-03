import { useEffect, useState } from "react";
import type { ContaBancariaRequest, ContaBancariaResponse } from "../../types";
import { criarConta, listarContas } from "../../services/contaService";

const initialData: ContaBancariaRequest = {
  nome: "",
  banco: "",
  tipo: "",
  saldoAtual: 0,
};

const inputClass = "border border-slate-300 rounded-lg p-2 w-full mb-4";

export default function Contas() {
  const [contas, setContas] = useState<ContaBancariaResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ContaBancariaRequest>(initialData);

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    criarConta(data)
      .then((response) => {
        setContas([...contas, response.data]);
        setData(initialData);
      })
      .catch(() => {
        setError("Erro ao criar conta.");
      });
  };

  useEffect(() => {
    listarContas()
      .then((response) => {
        setContas(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Erro ao listar contas.");
        setLoading(false);
      });
  }, []);

  return (
    <section className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-6 text-center">
        Contas Bancárias
      </h1>

      {loading ? (
        <p className="text-center text-slate-500">Carregando contas...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <>
          {contas.length === 0 ? (
            <p className="text-center text-slate-500 mb-6">Nenhuma conta encontrada.</p>
          ) : (
            <div className="grid grid-cols-3 gap-4 mb-8">
              {contas.map((conta) => (
                <div
                  key={conta.id}
                  className="bg-white rounded-xl shadow p-6 flex flex-col gap-3 border-t-4 border-emerald-500"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-800">{conta.nome}</h3>
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-100 text-emerald-800">
                      {conta.tipo}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-slate-800">
                    R$ {conta.saldoAtual.toFixed(2)}
                  </p>
                  <p className="text-sm text-slate-500">
                    <span className="font-medium text-slate-600">Banco:</span> {conta.banco}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6">
              Nova Conta
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Nome</label>
                <input
                  className={inputClass}
                  value={data.nome}
                  onChange={(e) => setData({ ...data, nome: e.target.value })}
                  type="text"
                  placeholder="Ex: Conta Principal"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Banco</label>
                <input
                  className={inputClass}
                  value={data.banco}
                  onChange={(e) => setData({ ...data, banco: e.target.value })}
                  type="text"
                  placeholder="Ex: Nubank"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Tipo de Conta</label>
                <select
                  className={inputClass}
                  value={data.tipo}
                  onChange={(e) => setData({ ...data, tipo: e.target.value })}
                  required
                >
                  <option value="" disabled>Selecione o tipo</option>
                  <option value="CORRENTE">Conta Corrente</option>
                  <option value="POUPANCA">Conta Poupança</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Saldo Atual</label>
                <input
                  className={inputClass}
                  value={data.saldoAtual}
                  onChange={(e) =>
                    setData({ ...data, saldoAtual: parseFloat(e.target.value) })
                  }
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  required
                />
              </div>

              <div className="col-span-2 flex justify-end">
                <button
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 cursor-pointer"
                  type="submit"
                >
                  Adicionar Conta
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </section>
  );
}
