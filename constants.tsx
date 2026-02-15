
import { Product, Customer, Transaction, UserRole, User } from './types';

export const COLORS = {
  primary: '#1E3A8A', // Azul Lumateck
  secondary: '#6D28D9', // Roxo Lumateck
};

export const MOCK_USER: User = {
  id: '1',
  name: 'Admin Lumateck',
  role: UserRole.ADMIN,
  email: 'admin@lumateck.com.br'
};

export const CATEGORIES = [
  'Capinhas', 'Películas', 'Cabos', 'Carregadores', 'Fones', 'Smartphones', 'Assistência Técnica'
];

export const MOCK_PRODUCTS: Product[] = [
  { id: '1', code: '78910', name: 'iPhone 15 Pro Max 256GB', category: 'Smartphones', brand: 'Apple', costPrice: 7500, salePrice: 9800, stock: 5, minStock: 2, supplier: 'Apple Brasil', entryDate: '2023-12-01' },
  { id: '2', code: '78911', name: 'Samsung S24 Ultra', category: 'Smartphones', brand: 'Samsung', costPrice: 6500, salePrice: 8200, stock: 3, minStock: 2, supplier: 'Samsung Brasil', entryDate: '2024-01-15' },
  { id: '3', code: '10001', name: 'Capa MagSafe Transparente', category: 'Capinhas', brand: 'Lumateck Premium', costPrice: 45, salePrice: 150, stock: 50, minStock: 10, supplier: 'Lumateck Import', entryDate: '2024-02-01' },
  { id: '4', code: '10002', name: 'Carregador 20W USB-C', category: 'Carregadores', brand: 'Lumateck Power', costPrice: 25, salePrice: 89, stock: 1, minStock: 15, supplier: 'Lumateck Import', entryDate: '2024-02-05' },
  { id: '5', code: '20001', name: 'Fone de Ouvido Bluetooth TWS', category: 'Fones', brand: 'Lumateck Audio', costPrice: 120, salePrice: 349, stock: 12, minStock: 5, supplier: 'Lumateck Import', entryDate: '2024-01-10' },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'João Silva', phone: '(11) 98888-7777', cpf: '123.456.789-00', email: 'joao@email.com', address: 'Rua das Flores, 123', birthday: '1990-05-15', totalSpent: 2500 },
  { id: 'c2', name: 'Maria Oliveira', phone: '(11) 97777-6666', cpf: '987.654.321-11', email: 'maria@email.com', address: 'Av. Paulista, 1500', birthday: '1985-11-20', totalSpent: 12400 },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', type: 'PAGAR', description: 'Fornecedor Apple', amount: 15000, dueDate: '2024-03-10', status: 'PENDENTE', category: 'Estoque' },
  { id: 't2', type: 'PAGAR', description: 'Aluguel Loja', amount: 3500, dueDate: '2024-03-05', status: 'PAGO', category: 'Fixa' },
  { id: 't3', type: 'RECEBER', description: 'Venda Maria Oliveira', amount: 8200, dueDate: '2024-02-28', status: 'PAGO', category: 'Vendas' },
];
