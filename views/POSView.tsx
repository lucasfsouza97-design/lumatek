
import React, { useState, useRef, useEffect } from 'react';
/* Added Package to the imports from lucide-react */
import { Search, ShoppingCart, Trash2, Plus, Minus, CreditCard, Banknote, QrCode, Receipt, DollarSign, X, Package } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { Product, SaleItem } from '../types';

const POSView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [discount, setDiscount] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.code.includes(searchTerm)
  );

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { product, quantity: 1, discount: 0 }]);
    }
    setSearchTerm('');
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.product.salePrice * item.quantity), 0);
  const total = subtotal - discount;

  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredProducts.length === 1) {
      addToCart(filteredProducts[0]);
    }
  };

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 animate-fadeIn">
      {/* Left Column - Product Search */}
      <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <form onSubmit={handleBarcodeSubmit} className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              ref={searchInputRef}
              type="text" 
              placeholder="Buscar por nome ou bipar código de barras..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] transition-all shadow-sm text-lg"
              autoFocus
            />
          </form>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map(product => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                disabled={product.stock <= 0}
                className={`p-4 rounded-2xl border transition-all text-left flex flex-col justify-between hover:shadow-md h-40 group ${
                  product.stock <= 0 ? 'bg-slate-50 opacity-60 cursor-not-allowed border-slate-100' : 'bg-white border-slate-200 hover:border-[#1E3A8A]'
                }`}
              >
                <div>
                  <span className="text-[10px] font-bold text-[#6D28D9] uppercase tracking-widest block mb-1">{product.category}</span>
                  <h4 className="font-bold text-slate-800 line-clamp-2 leading-tight group-hover:text-[#1E3A8A]">{product.name}</h4>
                  <p className="text-xs text-slate-500 mt-1">Ref: {product.code}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-lg font-black text-slate-900">R$ {product.salePrice.toLocaleString('pt-br')}</span>
                  <div className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${product.stock < 5 ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    Estoque: {product.stock}
                  </div>
                </div>
              </button>
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 py-12">
              <Package className="w-16 h-16 mb-4 opacity-20" />
              <p className="text-lg font-medium">Nenhum produto encontrado</p>
            </div>
          )}
        </div>
      </div>

      {/* Right Column - Cart & Checkout */}
      <div className="w-full md:w-[450px] flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <ShoppingCart className="text-[#1E3A8A]" />
            <h3 className="text-lg font-bold text-slate-800">Carrinho de Vendas</h3>
          </div>
          <span className="bg-[#1E3A8A] text-white px-3 py-1 rounded-full text-xs font-bold">{cart.length} itens</span>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 group animate-fadeInSlide">
              <div className="flex-1">
                <h4 className="font-bold text-slate-800 text-sm line-clamp-1">{item.product.name}</h4>
                <p className="text-xs text-slate-500">R$ {item.product.salePrice.toFixed(2)} / un</p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => updateQuantity(item.product.id, -1)}
                  className="w-8 h-8 flex items-center justify-center bg-white rounded-lg border border-slate-200 hover:text-red-500 transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center font-bold text-slate-800">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.product.id, 1)}
                  className="w-8 h-8 flex items-center justify-center bg-white rounded-lg border border-slate-200 hover:text-[#1E3A8A] transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
              <div className="text-right min-w-[80px]">
                <p className="font-black text-slate-900">R$ {(item.product.salePrice * item.quantity).toFixed(2)}</p>
                <button 
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-slate-400 hover:text-red-500 transition-colors p-1"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}

          {cart.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full py-12 text-slate-400">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <ShoppingCart className="opacity-20" size={32} />
              </div>
              <p className="font-medium">O carrinho está vazio</p>
            </div>
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-4">
          <div className="flex items-center justify-between text-slate-500 text-sm">
            <span>Subtotal</span>
            <span className="font-bold">R$ {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-slate-500 text-sm">
            <span>Desconto</span>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setDiscount(prev => Math.max(0, prev - 10))}
                className="text-slate-400 hover:text-red-500"
              ><Minus size={14}/></button>
              <span className="font-bold text-red-500">- R$ {discount.toFixed(2)}</span>
              <button 
                onClick={() => setDiscount(prev => prev + 10)}
                className="text-slate-400 hover:text-emerald-500"
              ><Plus size={14}/></button>
            </div>
          </div>
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <h2 className="text-2xl font-black text-[#1E3A8A]">Total</h2>
            <h2 className="text-3xl font-black text-slate-900">R$ {total.toFixed(2)}</h2>
          </div>
          
          <button 
            disabled={cart.length === 0}
            onClick={() => setShowCheckout(true)}
            className={`w-full py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all shadow-lg ${
              cart.length === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] text-white hover:opacity-90 active:scale-95 shadow-purple-100'
            }`}
          >
            Finalizar Venda
            <Receipt size={24} />
          </button>
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-8 w-full max-w-2xl shadow-2xl relative animate-scaleIn">
            <button 
              onClick={() => setShowCheckout(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="mb-8">
              <h2 className="text-3xl font-black text-slate-800">Finalizar Venda</h2>
              <p className="text-slate-500">Escolha o método de pagamento</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <button className="flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-[#1E3A8A] bg-blue-50 text-[#1E3A8A] transition-all">
                <CreditCard size={32} />
                <span className="font-bold">Cartão</span>
              </button>
              <button className="flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-slate-100 hover:border-[#1E3A8A] transition-all">
                <Banknote size={32} className="text-slate-400" />
                <span className="font-bold text-slate-600">Dinheiro</span>
              </button>
              <button className="flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-slate-100 hover:border-[#1E3A8A] transition-all">
                <QrCode size={32} className="text-slate-400" />
                <span className="font-bold text-slate-600">Pix</span>
              </button>
              <button className="flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-slate-100 hover:border-[#1E3A8A] transition-all">
                <DollarSign size={32} className="text-slate-400" />
                <span className="font-bold text-slate-600">Split</span>
              </button>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 space-y-4 mb-8 border border-slate-100">
              <div className="flex justify-between text-slate-500">
                <span>Resumo da Venda</span>
                <span>{cart.length} itens</span>
              </div>
              <div className="flex justify-between text-2xl font-black">
                <span className="text-slate-800">Valor Total</span>
                <span className="text-[#1E3A8A]">R$ {total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => {
                  setCart([]);
                  setShowCheckout(false);
                }}
                className="flex-1 py-4 rounded-xl border-2 border-slate-200 font-bold text-slate-500 hover:bg-slate-50 transition-all"
              >
                Cancelar
              </button>
              <button 
                onClick={() => {
                  alert('Venda processada com sucesso!');
                  setCart([]);
                  setShowCheckout(false);
                }}
                className="flex-[2] py-4 rounded-xl bg-[#1E3A8A] text-white font-bold text-lg hover:bg-blue-800 transition-all shadow-xl shadow-blue-100"
              >
                Confirmar Pagamento
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default POSView;
