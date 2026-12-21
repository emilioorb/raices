import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { renderizarApp } from '@/test/renderizar-app';

function conGrupos(...nombres: string[]) {
  return renderizarApp('/', async (base) => {
    for (const nombre of nombres) {
      await base.put('grupos', { id: nombre, nombre, creadoEn: new Date().toISOString() });
    }
  });
}

describe('Sesión de hoy en pantalla', () => {
  it('RF-01, criterio 1: con elegir el grupo empieza en la Bienvenida y recorre los cuatro bloques en orden', async () => {
    const usuario = userEvent.setup();
    await conGrupos('Lunes');

    await usuario.click(await screen.findByRole('button', { name: 'Empezar sesión con Lunes' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Bienvenida' })).toBeInTheDocument();
    expect(screen.getByText('Lunes, Baúl')).toBeInTheDocument();
    for (const bloque of ['Calentamiento', 'Actividad central', 'Cierre']) {
      await usuario.click(screen.getByRole('button', { name: 'Siguiente' }));
      expect(await screen.findByRole('heading', { level: 1, name: bloque })).toBeInTheDocument();
    }
    expect(screen.queryByRole('button', { name: 'Siguiente' })).not.toBeInTheDocument();
  });

  it('en la Bienvenida no se puede retroceder', async () => {
    const usuario = userEvent.setup();
    await conGrupos('Lunes');

    await usuario.click(await screen.findByRole('button', { name: 'Empezar sesión con Lunes' }));

    expect(await screen.findByRole('button', { name: 'Anterior' })).toBeDisabled();
  });

  it('RF-01, criterio 4: al volver a Inicio se ofrece seguir en el bloque donde quedó', async () => {
    const usuario = userEvent.setup();
    const { router } = await conGrupos('Lunes');

    await usuario.click(await screen.findByRole('button', { name: 'Empezar sesión con Lunes' }));
    await usuario.click(await screen.findByRole('button', { name: 'Siguiente' }));
    await screen.findByRole('heading', { level: 1, name: 'Calentamiento' });
    await router.navigate({ to: '/' });

    expect(await screen.findByRole('heading', { name: 'Hay una sesión sin terminar' })).toBeInTheDocument();
    expect(screen.getByText('Lunes, Baúl. Quedó en Calentamiento.')).toBeInTheDocument();
    await usuario.click(screen.getByRole('link', { name: 'Seguir sesión' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Calentamiento' })).toBeInTheDocument();
  });

  it('RF-01, criterio 2: terminar una sesión de Baúl hace que la siguiente del grupo sea de Palabras', async () => {
    const usuario = userEvent.setup();
    const { router } = await conGrupos('Lunes');

    await usuario.click(await screen.findByRole('button', { name: 'Empezar sesión con Lunes' }));
    await usuario.click(await screen.findByRole('button', { name: 'Terminar sesión' }));
    await usuario.click(screen.getByRole('button', { name: 'Sí, terminar' }));
    expect(await screen.findByRole('heading', { name: 'Sesión terminada' })).toBeInTheDocument();

    await router.navigate({ to: '/' });
    await usuario.click(await screen.findByRole('button', { name: 'Empezar sesión con Lunes' }));
    expect(await screen.findByText('Lunes, Palabras')).toBeInTheDocument();
  });

  it('descartar la sesión sin terminar vuelve a ofrecer los grupos', async () => {
    const usuario = userEvent.setup();
    const { router } = await conGrupos('Lunes');

    await usuario.click(await screen.findByRole('button', { name: 'Empezar sesión con Lunes' }));
    await screen.findByRole('heading', { level: 1, name: 'Bienvenida' });
    await router.navigate({ to: '/' });
    await usuario.click(await screen.findByRole('button', { name: 'Descartar sesión' }));
    await usuario.click(screen.getByRole('button', { name: 'Sí, descartar' }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Empezar sesión con Lunes' })).toBeInTheDocument();
    });
  });

  it('desde la sesión se puede descartar una empezada por error, y no cuenta para la rotación', async () => {
    const usuario = userEvent.setup();
    const { router } = await conGrupos('Lunes');

    await usuario.click(await screen.findByRole('button', { name: 'Empezar sesión con Lunes' }));
    await usuario.click(await screen.findByRole('button', { name: 'Descartar sesión' }));
    expect(screen.getByText(/seguirá siendo de Baúl/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Siguiente' })).not.toBeInTheDocument();
    await usuario.click(screen.getByRole('button', { name: 'Sí, descartar' }));
    expect(await screen.findByRole('heading', { name: 'Sesión descartada' })).toBeInTheDocument();

    await router.navigate({ to: '/' });
    await usuario.click(await screen.findByRole('button', { name: 'Empezar sesión con Lunes' }));
    expect(await screen.findByText('Lunes, Baúl')).toBeInTheDocument();
  });
});
