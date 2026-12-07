import { useEffect, useState } from 'react';

export function useConsulta(consultar, id) {
  const [estado, setEstado] = useState({ carregando: true });

  useEffect(() => {
    let ativo = true;
    const carregar = async () => {
      setEstado({ carregando: true });
      try {
        const dados = await consultar(id);
        if (ativo) setEstado({ dados });
      } catch (erro) {
        if (ativo) setEstado({ erro: erro.message });
      }
    };
    carregar();
    return () => {
      ativo = false;
    };
  }, [consultar, id]);

  return estado;
}
