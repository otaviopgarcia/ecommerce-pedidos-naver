async function request(path, options = {}) {
  const { body, ...init } = options;
  const response = await fetch('/api/' + path, {
    ...init,
    ...(body === undefined
      ? {}
      : {
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    const fields = error.campos?.map(
      (field) => field.campo + ': ' + field.mensagem,
    );
    throw new Error(
      fields?.length
        ? fields.join('. ')
        : error.mensagem || 'Falha na requisição (' + response.status + ').',
    );
  }
  return response.status === 204 ? undefined : response.json();
}

function salvar(recurso, { id, ...body }) {
  return request(id ? recurso + '/' + id : recurso, {
    method: id ? 'PUT' : 'POST',
    body,
  });
}

export const api = {
  getProdutos: () => request('produtos'),
  getProduto: (id) => request('produtos/' + id),
  salvarProduto: (produto) => salvar('produtos', produto),
  excluirProduto: (id) => request('produtos/' + id, { method: 'DELETE' }),
  getClientes: () => request('clientes'),
  salvarCliente: (cliente) => salvar('clientes', cliente),
  getPedidos: () => request('pedidos'),
  getPedido: (id) => request('pedidos/' + id),
  criarPedido: (body) => request('pedidos', { method: 'POST', body }),
  alterarStatus: (id, status) =>
    request('pedidos/' + id, { method: 'PATCH', body: { status } }),
  pagar: (body) => request('pagamentos', { method: 'POST', body }),
};
