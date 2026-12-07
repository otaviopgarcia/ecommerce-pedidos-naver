import { useState } from 'react';
import { api } from '../services/api';
import { useConsulta } from '../hooks/useConsulta';
import { Campo, Retorno, Titulo, moeda } from '../components/Interface';

const produtos = {
  plural: 'Produtos',
  singular: 'produto',
  listar: api.getProdutos,
  salvar: api.salvarProduto,
  excluir: api.excluirProduto,
  campos: [
    { name: 'nome', rotulo: 'Nome', maxLength: 120 },
    { name: 'categoria', rotulo: 'Categoria', maxLength: 80 },
    {
      name: 'preco',
      rotulo: 'Preço (R$)',
      type: 'number',
      min: 0.01,
      step: 0.01,
    },
    { name: 'estoque', rotulo: 'Estoque', type: 'number', min: 0, step: 1 },
    {
      name: 'imagemUrl',
      rotulo: 'URL da imagem',
      type: 'url',
      maxLength: 500,
      required: false,
    },
    {
      name: 'descricao',
      rotulo: 'Descrição',
      maxLength: 1000,
      required: false,
    },
  ],
};

const clientes = {
  plural: 'Clientes',
  singular: 'cliente',
  listar: api.getClientes,
  salvar: api.salvarCliente,
  campos: [
    { name: 'nome', rotulo: 'Nome', maxLength: 120 },
    { name: 'email', rotulo: 'E-mail', type: 'email', maxLength: 120 },
    {
      name: 'cpf',
      rotulo: 'CPF',
      inputMode: 'numeric',
      pattern: '[0-9]{11}|[0-9]{3}[.][0-9]{3}[.][0-9]{3}[-][0-9]{2}',
    },
    {
      name: 'telefone',
      rotulo: 'Telefone',
      type: 'tel',
      minLength: 10,
      maxLength: 20,
    },
    {
      name: 'cep',
      rotulo: 'CEP',
      inputMode: 'numeric',
      pattern: '[0-9]{5}[-]?[0-9]{3}',
    },
    { name: 'endereco', rotulo: 'Endereço', maxLength: 200 },
  ],
};

export function GestaoProdutos() {
  return <Cadastro config={produtos} />;
}
export function GestaoClientes() {
  return <Cadastro config={clientes} />;
}

function Cadastro({ config }) {
  const [form, setForm] = useState({});
  const [revisao, setRevisao] = useState(0);
  const [ocupado, setOcupado] = useState(false);
  const [mensagem, setMensagem] = useState({});
  const consulta = useConsulta(config.listar, revisao);

  async function salvar(event) {
    event.preventDefault();
    setOcupado(true);
    setMensagem({});
    try {
      const dados = { ...form };
      for (const campo of config.campos) {
        if (campo.type === 'number')
          dados[campo.name] = Number(dados[campo.name]);
      }
      await config.salvar(dados);
      setForm({});
      setRevisao((n) => n + 1);
      setMensagem({ sucesso: 'Cadastro salvo.' });
    } catch (error) {
      setMensagem({ erro: error.message });
    } finally {
      setOcupado(false);
    }
  }

  async function excluir(id) {
    if (!window.confirm('Excluir este produto?')) return;
    setOcupado(true);
    setMensagem({});
    try {
      await config.excluir(id);
      if (form.id === id) setForm({});
      setRevisao((n) => n + 1);
      setMensagem({ sucesso: 'Produto excluído.' });
    } catch (error) {
      setMensagem({ erro: error.message });
    } finally {
      setOcupado(false);
    }
  }

  return (
    <section className="space-y-5">
      <Titulo>Gestão de {config.plural}</Titulo>
      <form className="painel grid gap-4 sm:grid-cols-2" onSubmit={salvar}>
        <h2 className="text-xl font-bold sm:col-span-2">
          {form.id ? 'Editar' : 'Cadastrar'} {config.singular}
        </h2>
        {config.campos.map(({ rotulo, required = true, ...campo }) => (
          <Campo key={campo.name} rotulo={rotulo}>
            <input
              {...campo}
              required={required}
              value={form[campo.name] ?? ''}
              onChange={(e) =>
                setForm({ ...form, [campo.name]: e.target.value })
              }
            />
          </Campo>
        ))}
        <div className="flex flex-wrap gap-3 sm:col-span-2">
          <button className="acao" disabled={ocupado}>
            {ocupado ? 'Aguarde…' : 'Salvar cadastro'}
          </button>
          {form.id && (
            <button
              type="button"
              className="secundario"
              onClick={() => setForm({})}
            >
              Cancelar edição
            </button>
          )}
        </div>
        <div className="sm:col-span-2">
          <Retorno {...mensagem} />
        </div>
      </form>
      <Retorno {...consulta} />
      {consulta.dados?.length === 0 && <p>Nenhum cadastro encontrado.</p>}
      <ul className="grid gap-3">
        {consulta.dados?.map((item) => (
          <li
            className="painel flex flex-wrap items-center justify-between gap-3"
            key={item.id}
          >
            <div>
              <strong>{item.nome}</strong>
              <p>
                {item.email ??
                  moeda.format(item.preco) +
                    ' · ' +
                    item.estoque +
                    ' em estoque'}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                className="secundario"
                type="button"
                aria-label={'Editar ' + item.nome}
                disabled={ocupado}
                onClick={() => {
                  setForm(item);
                  document.querySelector('form input')?.focus();
                }}
              >
                Editar
              </button>
              {config.excluir && (
                <button
                  className="secundario"
                  type="button"
                  aria-label={'Excluir ' + item.nome}
                  disabled={ocupado}
                  onClick={() => excluir(item.id)}
                >
                  Excluir
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
