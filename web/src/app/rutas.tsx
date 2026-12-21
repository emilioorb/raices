import { createRootRoute, createRoute, createRouter, Outlet, type RouterHistory } from '@tanstack/react-router';

import { PantallaGrupos } from '@/features/grupos/PantallaGrupos';
import { PantallaSesion } from '@/features/sesion/PantallaSesion';

import { AvisoBaseCerrada } from './AvisoBaseCerrada';
import { PantallaInicio } from './PantallaInicio';

const raiz = createRootRoute({
  component: () => (
    <>
      <AvisoBaseCerrada />
      <Outlet />
    </>
  ),
});

const inicio = createRoute({ getParentRoute: () => raiz, path: '/', component: PantallaInicio });
const grupos = createRoute({ getParentRoute: () => raiz, path: 'grupos', component: PantallaGrupos });

const sesion = createRoute({ getParentRoute: () => raiz, path: 'sesion', component: PantallaSesion });

const arbolDeRutas = raiz.addChildren([inicio, grupos, sesion]);

export function crearRouter(historia?: RouterHistory) {
  return createRouter({
    routeTree: arbolDeRutas,
    basepath: import.meta.env.BASE_URL,
    ...(historia === undefined ? {} : { history: historia }),
  });
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof crearRouter>;
  }
}
