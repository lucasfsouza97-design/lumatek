
import React from 'react';
import { Wallet, ArrowUpCircle, ArrowDownCircle, PieChart, MoreHorizontal, Calendar, Plus } from 'lucide-react';
import { MOCK_TRANSACTIONS } from '../constants';

const FinanceView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Financial Overview Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-[#1E3A8A] to-[#1E40AF] p-8 rounded-3xl text-white shadow-xl shadow-blue-200">
          <div className="flex justify-between items-center mb-6">
            <Wallet size={24} className="opacity-80" />
            <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">Saldo Atual</span>
          </div>
          <p className="text-sm opacity-80 mb-1">Disponível em Caixa</p>
          <h2 className="text-4xl font-black mb-6">R$ 18.240,50</h2>
          <div className="flex items-center gap-2 text-emerald-300 text-sm font-bold">
            <ArrowUpCircle size={16} />
            +R$ 4.200 hoje
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <ArrowDownCircle size={32} className="text-rose-500" />
            <span className="text-xs font-bold text-rose-500 bg-rose-50 px-3 py-1 rounded-full uppercase">Contas a Pagar</span>
          </div>
          <div className="my-6">
            <p className="text-slate-500 text-sm mb-1 uppercase tracking-widest font-bold">Total Pendente</p>
            <h2 className="text-3xl font-black text-slate-800">R$ 12.540,00</h2>
          </div>
          <button className="w-full py-3 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold rounded-xl transition-all border border-slate-100">
            Ver Lançamentos
          </button>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <ArrowUpCircle size={32} className="text-emerald-500" />
            <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full uppercase">Contas a Receber</span>
          </div>
          <div className="my-6">
            <p className="text-slate-500 text-sm mb-1 uppercase tracking-widest font-bold">A Receber (30d)</p>
            <h2 className="text-3xl font-black text-slate-800">R$ 34.120,00</h2>
          </div>
          <button className="w-full py-3 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold rounded-xl transition-all border border-slate-100">
            Ver Previsões
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
            <h3 className="font-bold text-slate-800">Movimentações Recentes</h3>
            <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400">
              <Calendar size={20} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Descrição</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Vencimento</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Valor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {MOCK_TRANSACTIONS.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${t.type === 'PAGAR' ? 'bg-rose-50 text-rose-500' : 'bg-emerald-50 text-emerald-500'}`}>
                          {t.type === 'PAGAR' ? <ArrowDownCircle size={16} /> : <ArrowUpCircle size={16} />}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{t.description}</p>
                          <p className="text-xs text-slate-400">{t.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">{t.dueDate}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        t.status === 'PAGO' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                      }`}>
                        {t.status}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-right font-black ${
                      t.type === 'PAGAR' ? 'text-rose-600' : 'text-emerald-600'
                    }`}>
                      {t.type === 'PAGAR' ? '-' : ''} R$ {t.amount.toLocaleString('pt-br')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-slate-100">
            <button className="w-full py-2 text-sm font-bold text-[#1E3A8A] hover:bg-blue-50 rounded-lg">Exibir todas as movimentações</button>
          </div>
        </div>

        {/* Expenses Category Chart Placeholder */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-slate-800">Gastos por Categoria</h3>
            <PieChart size={20} className="text-slate-400" />
          </div>
          <div className="flex-1 flex flex-col justify-center items-center py-8">
            <div className="relative w-48 h-48 mb-8">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f1f5f9" strokeWidth="12" />
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#1E3A8A" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="100.48" />
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#6D28D9" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="200.96" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Total Gasto</p>
                <p className="text-xl font-black text-slate-800">R$ 18.5k</p>
              </div>
            </div>
            <div className="w-full space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#1E3A8A]"></div>
                  <span className="text-slate-600">Estoque</span>
                </div>
                <span className="font-bold">60%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#6D28D9]"></div>
                  <span className="text-slate-600">Fixas / Aluguel</span>
                </div>
                <span className="font-bold">25%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                  <span className="text-slate-600">Outros</span>
                </div>
                <span className="font-bold">15%</span>
              </div>
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-2 py-4 bg-[#6D28D9] text-white font-bold rounded-2xl shadow-lg shadow-purple-100 hover:opacity-90 transition-all mt-6">
            <Plus size={20} />
            Lançar Despesa
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinanceView;
