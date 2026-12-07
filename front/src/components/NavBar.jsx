import { NavLink } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export function Navbar() {
  const { carrinho } = useCart();
  const total = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  const links = [
    ['/', 'Catálogo'],
    ['/admin/produtos', 'Produtos'],
    ['/admin/clientes', 'Clientes'],
    ['/pedidos', 'Pedidos'],
    ['/carrinho', 'Carrinho (' + total + ')'],
  ];
  return (
    <nav aria-label="Menu principal" className="bg-orange-900 p-4 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <NavLink to="/" className="text-2xl font-black">
          NavEr
        </NavLink>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 font-medium">
          {links.map(([href, texto]) => (
            <li key={href}>
              <NavLink
                end={href === '/'}
                to={href}
                className={({ isActive }) => (isActive ? 'underline' : '')}
              >
                {texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
