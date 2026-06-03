import { useEffect, useState } from "react";
import { criarCartao, listarCartoes } from "../../services/cartaoService";
import { listarContas } from "../../services/contaService";
import type {
  CartaoCreditoRequest,
  CartaoCreditoResponse,
  ContaBancariaResponse,
} from "../../types";

const initialData: CartaoCreditoRequest = {
  nome: "",
  limite: 0,
  diaVencimento: 0,
  diaFechamento: 0,
  contaBancariaId: 0,
};

const inputClass = "border border-slate-300 rounded-lg p-2 w-full mb-4";

export default function Cartoes() {
  const [cartoes, setCartoes] = useState<CartaoCreditoResponse[]>([]);
  const [contasBancarias, setContasBancarias] = useState<
    ContaBancariaResponse[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<CartaoCreditoRequest>(initialData);

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    criarCartao(data)
      .then((response) => {
        setCartoes([...cartoes, response.data]);
        setData(initialData);
      })
      .catch(() => {
        setError("Erro ao criar cartão.");
      });
  };

  useEffect(() => {
    Promise.all([listarCartoes(), listarContas()])
      .then(([cartoesRes, contasRes]) => {
        setCartoes(cartoesRes.data);
        setContasBancarias(contasRes.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Erro ao carregar dados.");
        setLoading(false);
      });
  }, []);

  return (
    <section className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-6 text-center">
        Cartões
      </h1>

      {loading ? (
        <p className="text-center text-slate-500">Carregando cartões...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <>
          {cartoes.length === 0 ? (
            <p className="text-center text-slate-500 mb-6">Nenhum cartão encontrado.</p>
          ) : (
            <div className="grid grid-cols-3 gap-4 mb-8">
              {cartoes.map((cartao) => (
                <div
                  key={cartao.id}
                  className="bg-white rounded-xl shadow p-6 flex flex-col gap-3 border-t-4 border-blue-500"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-800">{cartao.nome}</h3>
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                      Venc. dia {cartao.diaVencimento}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-slate-800">
                    R$ {cartao.limite.toFixed(2)}
                  </p>
                  <div className="flex flex-col gap-1 text-sm text-slate-500">
                    <p>
                      <span className="font-medium text-slate-600">Fechamento:</span> dia {cartao.diaFechamento}
                    </p>
                    <p>
                      <span className="font-medium text-slate-600">Conta:</span> {cartao.contaBancariaNome}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6">
              Novo Cartão
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Nome</label>
                <input
                  className={inputClass}
                  type="text"
                  value={data.nome}
                  onChange={(e) => setData({ ...data, nome: e.target.value })}
                  placeholder="Ex: Nubank"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Limite</label>
                <input
                  className={inputClass}
                  type="number"
                  step="0.01"
                  value={data.limite}
                  onChange={(e) =>
                    setData({ ...data, limite: parseFloat(e.target.value) })
                  }
                  placeholder="0.00"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Dia do Vencimento</label>
                <input
                  className={inputClass}
                  type="number"
                  min={1}
                  max={31}
                  value={data.diaVencimento}
                  onChange={(e) =>
                    setData({ ...data, diaVencimento: parseInt(e.target.value) })
                  }
                  placeholder="1-31"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-600 mb-1">Dia do Fechamento</label>
                <input
                  className={inputClass}
                  type="number"
                  min={1}
                  max={31}
                  value={data.diaFechamento}
                  onChange={(e) =>
                    setData({ ...data, diaFechamento: parseInt(e.target.value) })
                  }
                  placeholder="1-31"
                  required
                />
              </div>

              <div className="flex flex-col col-span-2">
                <label className="text-sm font-medium text-slate-600 mb-1">Conta Bancária</label>
                <select
                  className={inputClass}
                  value={data.contaBancariaId}
                  onChange={(e) =>
                    setData({
                      ...data,
                      contaBancariaId: parseInt(e.target.value),
                    })
                  }
                  required
                >
                  <option value={0} disabled>
                    Selecione a conta bancária
                  </option>
                  {contasBancarias.map((conta) => (
                    <option value={conta.id} key={conta.id}>
                      {conta.nome}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-2 flex justify-end">
                <button
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 cursor-pointer"
                  type="submit"
                >
                  Adicionar Cartão
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </section>
  );
}
