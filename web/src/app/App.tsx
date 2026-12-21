import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from '@tanstack/react-router';
import { useState } from 'react';

import { obtenerBase } from '@/lib/almacen/base';
import { ProveedorDeBase } from '@/lib/almacen/contexto';

import { ProveedorDeActualizacion } from './actualizacion/ProveedorDeActualizacion';
import { crearRouter } from './rutas';

import './App.css';

export function App() {
  const [clienteDeConsultas] = useState(
    () => new QueryClient({ defaultOptions: { queries: { networkMode: 'always' }, mutations: { networkMode: 'always' } } }),
  );
  const [router] = useState(() => crearRouter());

  return (
    <ProveedorDeActualizacion>
      <QueryClientProvider client={clienteDeConsultas}>
        <ProveedorDeBase obtener={obtenerBase}>
          <RouterProvider router={router} />
        </ProveedorDeBase>
      </QueryClientProvider>
    </ProveedorDeActualizacion>
  );
}
