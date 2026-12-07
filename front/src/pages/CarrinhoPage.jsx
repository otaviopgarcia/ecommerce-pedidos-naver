import { Link } from 'react-router-dom';
import { Titulo, moeda } from '../components/Interface';
import { useCart } from '../contexts/CartContext';

export function CarrinhoPage() {
  const { carrinho, removerDoCarrinho, atualizarQuantidade, limparCarrinho, valorTotal } = useCart();
  if (!carrinho.length) return <section className="space-y-4">
    <Titulo>Seu carrinho está vazio</Titulo><Link to="/">Voltar ao catálogo</Link>
  </section>;

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Titulo>Carrinho de compras</Titulo>
        <button className="secundario" onClick={limparCarrinho}>Esvaziar carrinho</button>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-3">
        <ul className="grid gap-3 lg:col-span-2">
          {carrinho.map(item => <li className="painel flex flex-wrap items-center justify-between gap-3" key={item.id}>
            <div className="flex items-center gap-3">
              {item.imagemUrl && <img src={item.imagemUrl} alt={item.nome} className="h-16 w-16 rounded-lg object-cover" />}
              <div><Link to={'/produtos/' + item.id} className="font-bold">{item.nome}</Link>
                <p>{moeda.format(item.preco)} por unidade</p></div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button className="secundario" aria-label={'Diminuir quantidade de ' + item.nome}
                onClick={() => atualizarQuantidade(item.id, item.quantidade - 1)}>−</button>
              <span aria-label="Quantidade">{item.quantidade}</span>
              <button className="secundario" aria-label={'Aumentar quantidade de ' + item.nome}
                disabled={item.quantidade >= item.estoque}
                onClick={() => atualizarQuantidade(item.id, item.quantidade + 1)}>+</button>
              <button className="secundario" aria-label={'Remover ' + item.nome}
                onClick={() => removerDoCarrinho(item.id)}>Remover</button>
            </div>
            <p className="font-bold">{moeda.format(item.preco * item.quantidade)}</p>
          </li>)}
        </ul>
        <aside className="painel grid gap-3" aria-label="Resumo do pedido">
          <h2 className="text-xl font-bold">Resumo do pedido</h2>
          <p>Subtotal {moeda.format(valorTotal)}</p>
          <p>Frete grátis</p>
          <p className="text-lg font-bold">Total {moeda.format(valorTotal)}</p>
          <Link to="/checkout" className="acao text-center">Avançar para o Checkout</Link>
        </aside>
      </div>
    </section>
  );
}
