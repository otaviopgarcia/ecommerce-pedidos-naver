import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();
const chave = 'carrinho_ecommerce';

function restaurar() {
  try {
    const dados = JSON.parse(localStorage.getItem(chave) || '[]');
    return Array.isArray(dados) ? dados.filter(item => item && Number.isSafeInteger(item.id)
      && Number.isFinite(item.preco) && Number.isInteger(item.quantidade) && item.quantidade > 0) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [carrinho, setCarrinho] = useState(restaurar);

  useEffect(() => {
    localStorage.setItem(chave, JSON.stringify(carrinho));
  }, [carrinho]);

  function adicionarAoCarrinho(produto) {
    setCarrinho(anterior => {
      const item = anterior.find(i => i.id === produto.id);
      const quantidade = (item?.quantidade ?? 0) + 1;
      if (quantidade > produto.estoque) return anterior;
      return item ? anterior.map(i => i.id === produto.id ? { ...produto, quantidade } : i)
        : [...anterior, { ...produto, quantidade }];
    });
  }

  const removerDoCarrinho = id => setCarrinho(anterior => anterior.filter(item => item.id !== id));
  function atualizarQuantidade(id, quantidade) {
    if (quantidade <= 0) {
      removerDoCarrinho(id);
      return;
    }
    setCarrinho(anterior => anterior.map(item => item.id === id && quantidade <= item.estoque
      ? { ...item, quantidade } : item));
  }

  const limparCarrinho = () => setCarrinho([]);
  const valorTotal = carrinho.reduce((total, item) => total + Math.round(item.preco * 100) * item.quantidade, 0) / 100;

  return <CartContext.Provider value={{
    carrinho, adicionarAoCarrinho, removerDoCarrinho, atualizarQuantidade, limparCarrinho, valorTotal,
  }}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
