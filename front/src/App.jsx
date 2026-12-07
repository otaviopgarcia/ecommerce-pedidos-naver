import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import { Navbar } from './components/NavBar';
import { Titulo } from './components/Interface';
import { Catalogo, ProdutoDetalhe } from './pages/Catalogo';
import { GestaoClientes, GestaoProdutos } from './pages/GestaoProdutos';
import { CarrinhoPage } from './pages/CarrinhoPage';
import { Checkout } from './pages/Checkout';
import { PedidoDetalhe, Pedidos } from './pages/Pedidos';

export function Rotas() {
  return (
    <Routes>
      <Route path="/" element={<Catalogo />} />
      <Route path="/produtos/:id" element={<ProdutoDetalhe />} />
      <Route path="/admin/produtos" element={<GestaoProdutos />} />
      <Route path="/admin/clientes" element={<GestaoClientes />} />
      <Route path="/carrinho" element={<CarrinhoPage />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/pedidos" element={<Pedidos />} />
      <Route path="/pedidos/:id" element={<PedidoDetalhe />} />
      <Route
        path="*"
        element={
          <section className="space-y-4">
            <Titulo>Página não encontrada</Titulo>
            <Link to="/">Voltar ao catálogo</Link>
          </section>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-orange-50/40 text-orange-950">
          <a href="#conteudo" className="sr-only focus:not-sr-only">
            Pular para o conteúdo
          </a>
          <Navbar />
          <main
            id="conteudo"
            tabIndex={-1}
            className="mx-auto max-w-6xl px-4 py-6"
          >
            <Rotas />
          </main>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
