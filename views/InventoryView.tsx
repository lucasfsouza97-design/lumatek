
import React, { useState } from 'react';
import { Plus, Search, Filter, ArrowUpRight, ArrowDownRight, MoreVertical, Edit, Trash2 } from 'lucide-react';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';

const InventoryView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Pesquisar por nome, código ou fornecedor..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl font-medium text-slate-600 hover:bg-slate-50 transition-all">
            <Filter size={18} />
            Filtros
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] text-white rounded-xl font-bold shadow-lg shadow-purple-100 hover:opacity-90 transition-all">
            <Plus size={20} />
            Novo Produto
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 text-[#1E3A8A] rounded-xl flex items-center justify-center">
            <ArrowUpRight size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total em Estoque</p>
            <h3 className="text-2xl font-black text-slate-800">1.452 <span className="text-xs font-normal text-slate-400">unid.</span></h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 text-[#6D28D9] rounded-xl flex items-center justify-center">
            <ArrowDownRight size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Custo do Estoque</p>
            <h3 className="text-2xl font-black text-slate-800">R$ 482k</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Venda Estimada</p>
            <h3 className="text-2xl font-black text-slate-800">R$ 754k</h3>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Produto</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Categoria</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Estoque</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Preço Venda</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Margem</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_PRODUCTS.map((prod) => {
                const margin = ((prod.salePrice - prod.costPrice) / prod.salePrice * 100).toFixed(1);
                const isLow = prod.stock <= prod.minStock;

                return (
                  <tr key={prod.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-lg">
                          📦
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{prod.name}</p>
                          <p className="text-xs text-slate-400">SKU: {prod.code}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
                        {prod.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center">
                        <span className={`text-lg font-black ${isLow ? 'text-rose-500' : 'text-slate-800'}`}>
                          {prod.stock}
                        </span>
                        {isLow && (
                          <span className="text-[10px] font-black text-rose-500 bg-rose-50 px-2 rounded">MÍNIMO: {prod.minStock}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-black text-slate-900">
                      R$ {prod.salePrice.toLocaleString('pt-br', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-emerald-500 font-bold bg-emerald-50 px-2 py-1 rounded-lg">
                        {margin}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-white rounded-lg border border-slate-100 text-slate-400 hover:text-[#1E3A8A]">
                          <Edit size={16} />
                        </button>
                        <button className="p-2 hover:bg-white rounded-lg border border-slate-100 text-slate-400 hover:text-rose-500">
                          <Trash2 size={16} />
                        </button>
                        <button className="p-2 hover:bg-white rounded-lg border border-slate-100 text-slate-400 hover:text-slate-600">
                          <MoreVertical size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Internal icon dependency fix
const TrendingUp = ({ size, className }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

export default InventoryView;
