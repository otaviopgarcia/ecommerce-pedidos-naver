export const moeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function Titulo({ children }) {
  return (
    <h1 className="border-l-4 border-orange-600 pl-3 text-3xl font-bold text-orange-950">
      {children}
    </h1>
  );
}

export function Campo({ rotulo, children }) {
  return (
    <label className="grid min-w-0 gap-1 font-medium">
      {rotulo}
      {children}
    </label>
  );
}

export function Retorno({ carregando, erro, sucesso }) {
  if (erro)
    return (
      <p role="alert" className="rounded-lg bg-orange-100 p-3 font-medium">
        {erro}
      </p>
    );
  if (carregando) return <p role="status">Carregando…</p>;
  if (sucesso)
    return (
      <p role="status" className="rounded-lg bg-orange-50 p-3">
        {sucesso}
      </p>
    );
  return null;
}
