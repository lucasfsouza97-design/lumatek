
import React from 'react';
import { TrendingUp, Users, ShoppingBag, DollarSign, AlertTriangle, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

const data = [
  { name: '01/03', sales: 4200, profit: 1200 },
  { name: '02/03', sales: 3800, profit: 1100 },
  { name: '03/03', sales: 5100, profit: 1800 },
  { name: '04/03', sales: 4800, profit: 1500 },
  { name: '05/03', sales: 6200, profit: 2200 },
  { name: '06/03', sales: 5500, profit: 1900 },
  { name: '07/03', sales: 7400, profit: 2800 },
];

const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-start">
    <div>
      <p className="text-slate-500 text-sm font-medium mb-1 uppercase tracking-wider">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      {trend && (
        <span className={`text-xs font-semibold mt-2 flex items-center ${trend > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
          {trend > 0 ? '+' : ''}{trend}% em relação a ontem
        </span>
      )}
    </div>
    <div className={`p-3 rounded-xl ${color}`}>
      <Icon className="text-white w-6 h-6" />
    </div>
  </div>
);

const DashboardView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Faturamento Dia" value="R$ 7.420,00" icon={TrendingUp} color="bg-blue-600" trend={12} />
        <StatCard title="Faturamento Mês" value="R$ 158.340,00" icon={ShoppingBag} color="bg-purple-600" trend={8} />
        <StatCard title="Lucro Total Mês" value="R$ 42.150,00" icon={DollarSign} color="bg-indigo-600" trend={15} />
        <StatCard title="Ticket Médio" value="R$ 845,00" icon={Users} color="bg-emerald-600" trend={-3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-800">Desempenho de Vendas (Últimos 7 dias)</h3>
            <select className="bg-slate-50 border border-slate-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none">
              <option>Esta Semana</option>
              <option>Mês Atual</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                  cursor={{stroke: '#1E3A8A', strokeWidth: 2}}
                />
                <Area type="monotone" dataKey="sales" stroke="#1E3A8A" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Goal Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Target className="text-purple-600 w-5 h-5" />
            <h3 className="text-lg font-bold text-slate-800">Meta de Faturamento</h3>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="text-center mb-4">
              <p className="text-slate-500 text-sm">Progresso Atual</p>
              <h2 className="text-4xl font-extrabold text-[#1E3A8A]">79%</h2>
              <p className="text-slate-400 text-xs mt-1">R$ 158k de R$ 200k</p>
            </div>
            <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden mb-8">
              <div className="bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] h-full transition-all duration-1000" style={{width: '79%'}}></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-xs text-slate-500">Restante</p>
                <p className="text-lg font-bold text-slate-700">R$ 41.6k</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-xs text-slate-500">Dias Úteis</p>
                <p className="text-lg font-bold text-slate-700">12 dias</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Produtos Mais Vendidos</h3>
          <div className="space-y-4">
            {[
              { name: 'iPhone 15 Pro Max', sales: 42, growth: '+12%', icon: '📱' },
              { name: 'Samsung S24 Ultra', sales: 38, growth: '+5%', icon: '📱' },
              { name: 'Fone Lumateck Pro', sales: 125, growth: '+25%', icon: '🎧' },
              { name: 'Capa MagSafe Premium', sales: 89, growth: '+18%', icon: '🛡️' },
            ].map((prod, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all cursor-default group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                    {prod.icon}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">{prod.name}</p>
                    <p className="text-xs text-slate-500">{prod.sales} unidades vendidas</p>
                  </div>
                </div>
                <span className="text-emerald-500 font-bold text-sm bg-emerald-50 px-2 py-1 rounded-lg">{prod.growth}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-6">
            <AlertTriangle className="text-amber-500 w-5 h-5" />
            <h3 className="text-lg font-bold text-slate-800">Alertas de Estoque Baixo</h3>
          </div>
          <div className="space-y-4">
            {[
              { name: 'Carregador Turbo 20W', current: 2, min: 10 },
              { name: 'Película de Vidro S24', current: 5, min: 15 },
              { name: 'Cabo Lightning 1m', current: 3, min: 20 },
              { name: 'Bateria iPhone 11', current: 1, min: 5 },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-amber-100 bg-amber-50/30">
                <div>
                  <p className="font-bold text-slate-800">{item.name}</p>
                  <p className="text-xs text-slate-500">Mínimo sugerido: {item.min} unidades</p>
                </div>
                <div className="text-right">
                  <span className="text-amber-600 font-bold text-lg">{item.current}</span>
                  <p className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Crítico</p>
                </div>
              </div>
            ))}
            <button className="w-full mt-2 py-2 text-sm font-bold text-amber-600 hover:bg-amber-100 rounded-lg transition-all">
              Gerar Pedido de Compra
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
