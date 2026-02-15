
import React from 'react';
import { UserPlus, Search, Phone, Mail, Calendar, MapPin, ExternalLink } from 'lucide-react';
import { MOCK_CUSTOMERS } from '../constants';

const CustomerView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-slate-800">Clientes Lumateck</h2>
          <p className="text-slate-500">Gerencie sua base de clientes e histórico de fidelidade</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] text-white rounded-xl font-bold shadow-lg shadow-purple-100">
          <UserPlus size={20} />
          Novo Cliente
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-100 h-fit">
          <h3 className="font-bold text-slate-800 mb-4">Busca Rápida</h3>
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Nome, CPF ou Telefone..." 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            />
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100">
              <p className="text-xs text-blue-600 font-black uppercase mb-1">Estatística</p>
              <h4 className="text-2xl font-black text-slate-800">1.284</h4>
              <p className="text-sm text-slate-500">Clientes ativos este mês</p>
            </div>
            <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-100">
              <p className="text-xs text-purple-600 font-black uppercase mb-1">Aniversariantes</p>
              <h4 className="text-2xl font-black text-slate-800">12</h4>
              <p className="text-sm text-slate-500">Hoje (07/03)</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MOCK_CUSTOMERS.map((customer) => (
            <div key={customer.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-xl font-bold text-slate-400">
                  {customer.name.charAt(0)}
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Total Gasto</p>
                  <p className="text-lg font-black text-[#1E3A8A]">R$ {customer.totalSpent.toLocaleString('pt-br')}</p>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-slate-800 mb-4 group-hover:text-[#6D28D9] transition-colors">{customer.name}</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <Phone size={16} className="text-slate-300" />
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <Mail size={16} className="text-slate-300" />
                  <span>{customer.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <Calendar size={16} className="text-slate-300" />
                  <span>Nasc: {customer.birthday}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between">
                <button className="text-xs font-bold text-slate-400 hover:text-[#1E3A8A] flex items-center gap-1">
                  Ver Histórico
                  <ExternalLink size={12} />
                </button>
                <button className="text-xs font-bold text-[#6D28D9] hover:underline">
                  Editar Cadastro
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerView;
