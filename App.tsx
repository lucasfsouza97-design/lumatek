
import React, { useState, useEffect } from 'react';
import { LayoutDashboard, ShoppingCart, Package, Users, DollarSign, BarChart3, Settings, LogOut, Menu, X, Bell } from 'lucide-react';
import { MOCK_USER, COLORS } from './constants';
import DashboardView from './views/DashboardView';
import POSView from './views/POSView';
import InventoryView from './views/InventoryView';
import CustomerView from './views/CustomerView';
import FinanceView from './views/FinanceView';
import ReportsView from './views/ReportsView';

type ViewType = 'dashboard' | 'pos' | 'inventory' | 'customers' | 'finance' | 'reports';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Auto-login for demo purposes
  useEffect(() => {
    setIsLoggedIn(true);
  }, []);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1E3A8A] to-[#6D28D9]">
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-[#1E3A8A] rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-200">
              <Package className="text-white w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bold text-[#1E3A8A]">Lumateck</h1>
            <p className="text-slate-500 font-medium">Gestão Tecnológica de Celulares</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">E-mail</label>
              <input 
                type="email" 
                defaultValue="admin@lumateck.com.br"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#6D28D9] transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Senha</label>
              <input 
                type="password" 
                defaultValue="123456"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#6D28D9] transition-all"
              />
            </div>
            <button 
              onClick={() => setIsLoggedIn(true)}
              className="w-full bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] text-white py-3 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity mt-4 shadow-lg shadow-purple-200"
            >
              Entrar no Sistema
            </button>
          </div>
          <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between text-xs text-slate-400">
            <span>Versão 2.4.0</span>
            <span className="cursor-pointer hover:text-[#6D28D9]">Esqueci minha senha</span>
          </div>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pos', label: 'PDV / Vendas', icon: ShoppingCart },
    { id: 'inventory', label: 'Estoque', icon: Package },
    { id: 'customers', label: 'Clientes', icon: Users },
    { id: 'finance', label: 'Financeiro', icon: DollarSign },
    { id: 'reports', label: 'Relatórios', icon: BarChart3 },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardView />;
      case 'pos': return <POSView />;
      case 'inventory': return <InventoryView />;
      case 'customers': return <CustomerView />;
      case 'finance': return <FinanceView />;
      case 'reports': return <ReportsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-[#1E3A8A] text-white transition-all duration-300 flex flex-col z-50`}
      >
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">Lumateck</span>
            </div>
          ) : (
            <Package className="w-8 h-8 text-white mx-auto" />
          )}
        </div>

        <nav className="flex-1 mt-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id as ViewType)}
              className={`w-full flex items-center p-3 rounded-xl transition-all ${
                currentView === item.id 
                  ? 'bg-gradient-to-r from-white/20 to-[#6D28D9] text-white shadow-lg' 
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <item.icon className={`w-6 h-6 ${isSidebarOpen ? 'mr-3' : 'mx-auto'}`} />
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center p-3 rounded-xl text-white/70 hover:bg-red-500/20 hover:text-red-300 transition-all"
          >
            <LogOut className={`w-6 h-6 ${isSidebarOpen ? 'mr-3' : 'mx-auto'}`} />
            {isSidebarOpen && <span className="font-medium">Sair</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <h2 className="text-xl font-bold text-slate-800 capitalize">
              {menuItems.find(m => m.id === currentView)?.label}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-slate-100 rounded-full text-slate-500">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-1 rounded-lg transition-all">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800">{MOCK_USER.name}</p>
                <p className="text-xs text-slate-500">{MOCK_USER.role}</p>
              </div>
              <div className="w-10 h-10 bg-[#6D28D9] rounded-full flex items-center justify-center text-white font-bold border-2 border-white shadow-md">
                AL
              </div>
            </div>
          </div>
        </header>

        {/* View Container */}
        <div className="flex-1 overflow-y-auto p-6">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
