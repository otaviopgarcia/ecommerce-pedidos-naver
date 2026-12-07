import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, test, vi } from 'vitest';
import { CartProvider } from '../contexts/CartContext';
import { api } from '../services/api';
import { Catalogo } from './Catalogo';

const produtos = [
  { id: 1, nome: 'Teclado', categoria: 'Periféricos', preco: 150, estoque: 1 },
  { id: 2, nome: 'Monitor', categoria: 'Vídeo', preco: 780, estoque: 0 },
];

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
});

function abrirCatalogo() {
  return render(
    <MemoryRouter>
      <CartProvider>
        <Catalogo />
      </CartProvider>
    </MemoryRouter>,
  );
}

test('carrega produtos, filtra por preço e impede exceder o estoque', async () => {
  vi.spyOn(api, 'getProdutos').mockResolvedValue(produtos);
  abrirCatalogo();
  expect(screen.getByRole('status')).toHaveTextContent('Carregando');
  expect(
    await screen.findByRole('link', { name: 'Monitor' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Sem estoque' })).toBeDisabled();
  fireEvent.change(screen.getByLabelText('Preço máximo'), {
    target: { value: '200' },
  });
  expect(
    screen.queryByRole('link', { name: 'Monitor' }),
  ).not.toBeInTheDocument();
  fireEvent.click(
    screen.getByRole('button', { name: 'Adicionar ao carrinho' }),
  );
  expect(
    screen.getByRole('button', { name: 'Limite no carrinho' }),
  ).toBeDisabled();
});

test('exibe a falha de comunicação com a API', async () => {
  vi.spyOn(api, 'getProdutos').mockRejectedValue(new Error('API indisponível'));
  abrirCatalogo();
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'API indisponível',
  );
});
