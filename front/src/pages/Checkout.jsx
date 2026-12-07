import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { api } from '../services/api';
import { useConsulta } from '../hooks/useConsulta';
import { Campo, Retorno, Titulo, moeda } from '../components/Interface';

export const formas = {
  PIX: 'Pix',
  CARTAO: 'Cartão de crédito',
  BOLETO: 'Boleto',
};

export function Checkout() {
  const { carrinho, valorTotal, limparCarrinho } = useCart();
  const navigate = useNavigate();
  const consulta = useConsulta(api.getClientes);
  const [clienteId, setClienteId] = useState('');
  const [endereco, setEndereco] = useState('');
  const [metodo, setMetodo] = useState('PIX');
  const [resultado, setResultado] = useState('APROVADO');
  const [pedido, setPedido] = useState(null);
  const [processando, setProcessando] = useState(false);
  const [erro, setErro] = useState('');

  async function finalizar(event) {
    event.preventDefault();
    setProcessando(true);
    setErro('');
    try {
      const criado =
        pedido ??
        (await api.criarPedido({
          clienteId: Number(clienteId),
          endereco,
          itens: carrinho.map((item) => ({
            produtoId: item.id,
            quantidade: item.quantidade,
          })),
        }));
      setPedido(criado);
      const salvo = await api.pagar({ pedidoId: criado.id, metodo, resultado });
      limparCarrinho();
      navigate('/pedidos/' + salvo.id, { state: { pagamento: resultado } });
    } catch (error) {
      setErro(error.message);
    } finally {
      setProcessando(false);
    }
  }

  if (!carrinho.length)
    return (
      <p>
        Seu carrinho está vazio. <Link to="/">Ver catálogo</Link>
      </p>
    );

  return (
    <section className="space-y-5">
      <Titulo>Checkout e pagamento</Titulo>
      <Retorno {...consulta} />
      {consulta.dados?.length === 0 && (
        <p>
          <Link to="/admin/clientes">Cadastre um cliente</Link> para continuar.
        </p>
      )}
      <form onSubmit={finalizar} className="painel grid gap-4 md:grid-cols-2">
        <Campo rotulo="Cliente">
          <select
            value={clienteId}
            required
            disabled={processando || Boolean(pedido)}
            onChange={(e) => {
              const id = e.target.value;
              setClienteId(id);
              setEndereco(
                consulta.dados?.find((c) => String(c.id) === id)?.endereco ??
                  '',
              );
            }}
          >
            <option value="">Selecione um cliente</option>
            {consulta.dados?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
        </Campo>
        <Campo rotulo="Endereço de entrega">
          <input
            required
            maxLength={200}
            value={endereco}
            disabled={processando || Boolean(pedido)}
            onChange={(e) => setEndereco(e.target.value)}
          />
        </Campo>
        <Campo rotulo="Forma de pagamento">
          <select value={metodo} onChange={(e) => setMetodo(e.target.value)}>
            {Object.entries(formas).map(([valor, rotulo]) => (
              <option key={valor} value={valor}>
                {rotulo}
              </option>
            ))}
          </select>
        </Campo>
        <Campo rotulo="Resultado da simulação">
          <select
            value={resultado}
            onChange={(e) => setResultado(e.target.value)}
          >
            <option value="APROVADO">Aprovado</option>
            <option value="RECUSADO">Recusado</option>
            <option value="PENDENTE">Pendente</option>
          </select>
        </Campo>
        <p className="font-bold md:col-span-2">
          Total {moeda.format(pedido?.total ?? valorTotal)}
        </p>
        <div className="md:col-span-2">
          <Retorno erro={erro} />
        </div>
        <button
          className="acao justify-self-start"
          disabled={processando || !consulta.dados?.length}
        >
          {processando
            ? 'Processando…'
            : pedido
              ? 'Tentar pagamento novamente'
              : 'Finalizar pedido'}
        </button>
      </form>
    </section>
  );
}
