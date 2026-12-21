import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { render } from '@testing-library/react';

import { crearRouter } from '@/app/rutas';
import { ProveedorDeBase } from '@/lib/almacen/contexto';

import { abrirBaseDePrueba } from './base-de-prueba';

export async function renderizarApp(ruta = '/') {
  const base = await abrirBaseDePrueba();
  const clienteDeConsultas = new QueryClient({
    defaultOptions: { queries: { retry: false, networkMode: 'always' }, mutations: { networkMode: 'always' } },
  });
  const router = crearRouter(createMemoryHistory({ initialEntries: [ruta] }));
  const vista = render(
    <QueryClientProvider client={clienteDeConsultas}>
      <ProveedorDeBase obtener={() => Promise.resolve(base)}>
        <RouterProvider router={router} />
      </ProveedorDeBase>
    </QueryClientProvider>,
  );
  return { ...vista, base, router };
}
