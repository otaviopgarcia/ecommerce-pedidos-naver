import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { api } from '../services/api';
import { useConsulta } from '../hooks/useConsulta';
import { Campo, Retorno, Titulo, moeda } from '../components/Interface';
import { formas } from './Checkout';

const status = {
  PENDENTE: 'Pendente',
  PAGO: 'Pago',
  ENVIADO: 'Enviado',
  ENTREGUE: 'Entregue',
  CANCELADO: 'Cancelado',
};
const proximo = { PENDENTE: 'CANCELADO', PAGO: 'ENVIADO', ENVIADO: 'ENTREGUE' };
const data = (valor) => new Date(valor).toLocaleString('pt-BR');

export function Pedidos() {
  const consulta = useConsulta(api.getPedidos);
  const [filtro, setFiltro] = useState('');
  const pedidos = consulta.dados?.filter((p) => !filtro || filtro === p.status);
  return (
    <section className="space-y-5">
      <Titulo>Acompanhamento de pedidos</Titulo>
      <Campo rotulo="Filtrar por status">
        <select
          className="max-w-xs"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        >
          <option value="">Todos</option>
          {Object.entries(status).map(([valor, rotulo]) => (
            <option key={valor} value={valor}>
              {rotulo}
            </option>
          ))}
        </select>
      </Campo>
      <Retorno {...consulta} />
      {pedidos?.length === 0 && <p>Nenhum pedido encontrado.</p>}
      <ul className="grid gap-3">
        {pedidos?.map((p) => (
          <li
            key={p.id}
            className="painel flex flex-wrap items-center justify-between gap-3"
          >
            <div>
              <Link to={'/pedidos/' + p.id} className="font-bold">
                Pedido #{p.id}
              </Link>
              <p>
                {p.cliente} · {data(p.data)}
              </p>
            </div>
            <p>
              {status[p.status]} · {moeda.format(p.total)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PedidoDetalhe() {
  const { id } = useParams();
  const { state } = useLocation();
  const consulta = useConsulta(api.getPedido, id);
  const [atualizado, setAtualizado] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [erro, setErro] = useState('');
  const pedido = atualizado?.id === Number(id) ? atualizado : consulta.dados;

  async function atualizar(operacao) {
    setOcupado(true);
    setErro('');
    try {
      setAtualizado(await operacao());
    } catch (error) {
      setErro(error.message);
    } finally {
      setOcupado(false);
    }
  }

  return (
    <section className="space-y-5">
      <Link to="/pedidos">Voltar aos pedidos</Link>
      <Retorno {...consulta} />
      {pedido && (
        <>
          <Titulo>Pedido #{pedido.id}</Titulo>
          <Retorno
            erro={erro}
            sucesso={
              pedido.status === 'PAGO' && state?.pagamento === 'APROVADO'
                ? 'Pagamento aprovado.'
                : pedido.status === 'PENDENTE' &&
                    state?.pagamento === 'PENDENTE'
                  ? 'Pagamento pendente.'
                  : ''
            }
          />
          <div className="painel grid gap-3">
            <p>
              <strong>Status:</strong> {status[pedido.status]}
            </p>
            <p>
              <strong>Cliente:</strong> {pedido.cliente}
            </p>
            <p>
              <strong>Endereço:</strong> {pedido.endereco}
            </p>
            <p>
              <strong>Pagamento:</strong>{' '}
              {formas[pedido.formaPagamento] ?? 'Não informado'}
            </p>
            <p>
              <strong>Total:</strong> {moeda.format(pedido.total)}
            </p>
            <h2 className="text-xl font-bold">Itens</h2>
            <ul className="list-disc pl-5">
              {pedido.itens.map((i) => (
                <li key={i.id}>
                  {i.quantidade} × {i.nome} ·{' '}
                  {moeda.format(i.preco * i.quantidade)}
                </li>
              ))}
            </ul>
          </div>
          <div className="painel grid gap-3">
            <h2 className="text-xl font-bold">Linha do tempo</h2>
            <ol className="list-decimal pl-5">
              {pedido.historico.map((evento, i) => (
                <li key={i}>
                  {status[evento.status]} · {data(evento.data)}
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-3">
              {pedido.status === 'PENDENTE' && pedido.formaPagamento && (
                <button
                  className="acao"
                  disabled={ocupado}
                  onClick={() =>
                    atualizar(() =>
                      api.pagar({
                        pedidoId: pedido.id,
                        metodo: pedido.formaPagamento,
                        resultado: 'APROVADO',
                      }),
                    )
                  }
                >
                  Confirmar pagamento simulado
                </button>
              )}
              {proximo[pedido.status] && (
                <button
                  className="secundario"
                  disabled={ocupado}
                  onClick={() =>
                    atualizar(() =>
                      api.alterarStatus(pedido.id, proximo[pedido.status]),
                    )
                  }
                >
                  {pedido.status === 'PENDENTE'
                    ? 'Cancelar pedido'
                    : 'Marcar como ' +
                      status[proximo[pedido.status]].toLowerCase()}
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
