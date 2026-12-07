import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { useConsulta } from '../hooks/useConsulta';
import { Campo, Retorno, Titulo, moeda } from '../components/Interface';

export function filtrarProdutos(
  produtos,
  { busca, categoria, minimo, maximo },
) {
  return produtos.filter(
    (p) =>
      p.nome.toLowerCase().includes(busca.trim().toLowerCase()) &&
      (!categoria || p.categoria === categoria) &&
      (minimo === '' || p.preco >= Number(minimo)) &&
      (maximo === '' || p.preco <= Number(maximo)),
  );
}

export function Catalogo() {
  const consulta = useConsulta(api.getProdutos);
  const [filtros, setFiltros] = useState({
    busca: '',
    categoria: '',
    minimo: '',
    maximo: '',
  });
  const definir = (campo) => (e) =>
    setFiltros({ ...filtros, [campo]: e.target.value });
  const categorias = [...new Set(consulta.dados?.map((p) => p.categoria))];
  const produtos = filtrarProdutos(consulta.dados ?? [], filtros);
  return (
    <section className="space-y-5">
      <Titulo>Catálogo de Produtos</Titulo>
      <div className="painel grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Campo rotulo="Buscar por nome">
          <input value={filtros.busca} onChange={definir('busca')} />
        </Campo>
        <Campo rotulo="Categoria">
          <select value={filtros.categoria} onChange={definir('categoria')}>
            <option value="">Todas</option>
            {categorias.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Campo>
        <Campo rotulo="Preço mínimo">
          <input
            type="number"
            min="0"
            value={filtros.minimo}
            onChange={definir('minimo')}
          />
        </Campo>
        <Campo rotulo="Preço máximo">
          <input
            type="number"
            min="0"
            value={filtros.maximo}
            onChange={definir('maximo')}
          />
        </Campo>
      </div>
      <Retorno {...consulta} />
      {consulta.dados && !produtos.length && <p>Nenhum produto encontrado.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {produtos.map((p) => (
          <CartaoProduto key={p.id} produto={p} />
        ))}
      </div>
    </section>
  );
}

export function CartaoProduto({ produto, detalhes = false }) {
  const { adicionarAoCarrinho, carrinho } = useCart();
  const [mensagem, setMensagem] = useState('');
  const quantidade =
    carrinho.find((item) => item.id === produto.id)?.quantidade ?? 0;
  return (
    <article className="painel grid content-start gap-3">
      {produto.imagemUrl && (
        <img
          src={produto.imagemUrl}
          alt={produto.nome}
          className="h-48 w-full rounded-lg object-cover"
        />
      )}
      <p className="text-sm font-medium">{produto.categoria}</p>
      {!detalhes && (
        <h2 className="text-xl font-bold">
          <Link to={'/produtos/' + produto.id}>{produto.nome}</Link>
        </h2>
      )}
      <p>{produto.descricao}</p>
      <p className="text-lg font-bold">{moeda.format(produto.preco)}</p>
      <p>Estoque disponível: {produto.estoque}</p>
      <button
        className="acao justify-self-start"
        disabled={quantidade >= produto.estoque}
        onClick={() => {
          adicionarAoCarrinho(produto);
          setMensagem('Produto adicionado ao carrinho.');
        }}
      >
        {produto.estoque <= 0
          ? 'Sem estoque'
          : quantidade >= produto.estoque
            ? 'Limite no carrinho'
            : 'Adicionar ao carrinho'}
      </button>
      <Retorno sucesso={mensagem} />
    </article>
  );
}

export function ProdutoDetalhe() {
  const { id } = useParams();
  const consulta = useConsulta(api.getProduto, id);
  return (
    <section className="space-y-5">
      <Link to="/">Voltar ao catálogo</Link>
      <Retorno {...consulta} />
      {consulta.dados && (
        <>
          <Titulo>{consulta.dados.nome}</Titulo>
          <CartaoProduto produto={consulta.dados} detalhes />
        </>
      )}
    </section>
  );
}
