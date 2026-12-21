import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { renderizarApp } from '@/test/renderizar-app';

describe('Grupos en pantalla', () => {
  it('RF-01, criterio 6: recién instalada, Inicio pide crear el primer grupo', async () => {
    await renderizarApp('/');

    expect(await screen.findByRole('heading', { name: 'Cree el primer grupo' })).toBeInTheDocument();
  });

  it('RF-01, criterio 6: crear el primer grupo lo muestra en Inicio', async () => {
    const usuario = userEvent.setup();
    await renderizarApp('/');

    await usuario.type(await screen.findByLabelText('Nombre del grupo'), 'Grupo de los martes');
    await usuario.click(screen.getByRole('button', { name: 'Crear grupo' }));

    expect(await screen.findByRole('heading', { name: 'Grupos del centro' })).toBeInTheDocument();
    expect(screen.getByText('Grupo de los martes')).toBeInTheDocument();
  });

  it('RF-01, criterio 6: guardar sin nombre dice qué falta y devuelve el foco al campo', async () => {
    const usuario = userEvent.setup();
    await renderizarApp('/');

    await usuario.click(await screen.findByRole('button', { name: 'Crear grupo' }));

    const campo = screen.getByLabelText('Nombre del grupo');
    expect(await screen.findByText('Escriba el nombre del grupo.')).toBeInTheDocument();
    expect(campo).toHaveAttribute('aria-invalid', 'true');
    expect(campo).toHaveFocus();
  });

  it('RF-01, criterio 6: en Grupos se crean más grupos y se les cambia el nombre', async () => {
    const usuario = userEvent.setup();
    await renderizarApp('/grupos');

    await usuario.type(await screen.findByLabelText('Nombre del grupo'), 'Lunes');
    await usuario.click(screen.getByRole('button', { name: 'Crear grupo' }));
    const campoNuevo = screen.getByLabelText('Nombre del grupo');
    await waitFor(() => {
      expect(campoNuevo).toHaveValue('');
    });
    await usuario.type(campoNuevo, 'Jueves');
    await usuario.click(screen.getByRole('button', { name: 'Crear grupo' }));

    const lista = await screen.findByRole('list', { name: 'Grupos del centro' });
    await within(lista).findByText('Jueves');
    const filaLunes = within(lista).getByText('Lunes').closest('li');
    if (filaLunes === null) throw new Error('falta la fila de Lunes');

    await usuario.click(within(filaLunes).getByRole('button', { name: 'Cambiar nombre' }));
    const campo = within(lista).getByLabelText('Nuevo nombre para «Lunes»');
    await usuario.clear(campo);
    await usuario.type(campo, 'Lunes en la mañana');
    await usuario.click(within(lista).getByRole('button', { name: 'Guardar nombre' }));

    expect(await within(lista).findByText('Lunes en la mañana')).toBeInTheDocument();
    expect(within(lista).getByText('Jueves')).toBeInTheDocument();
  });

  it('RF-01, criterio 6: quita un grupo sin sesiones después de confirmar', async () => {
    const usuario = userEvent.setup();
    await renderizarApp('/grupos');

    await usuario.type(await screen.findByLabelText('Nombre del grupo'), 'Viernes');
    await usuario.click(screen.getByRole('button', { name: 'Crear grupo' }));
    const lista = await screen.findByRole('list', { name: 'Grupos del centro' });
    await within(lista).findByText('Viernes');

    await usuario.click(within(lista).getByRole('button', { name: 'Quitar grupo' }));
    await usuario.click(within(lista).getByRole('button', { name: 'Sí, quitar' }));

    await waitFor(() => {
      expect(within(lista).queryByText('Viernes')).not.toBeInTheDocument();
    });
  });

  it('RF-01, criterio 6: un grupo con sesiones no ofrece quitarse', async () => {
    const { base } = await renderizarApp('/grupos');
    await base.put('grupos', { id: 'g1', nombre: 'Miércoles', creadoEn: '2027-01-05T15:00:00.000Z' });
    await base.put('sesiones', { id: 's1', grupoId: 'g1', fecha: '2027-01-06' });
    const usuario = userEvent.setup();

    await usuario.type(await screen.findByLabelText('Nombre del grupo'), 'Otro');
    await usuario.click(screen.getByRole('button', { name: 'Crear grupo' }));

    const lista = await screen.findByRole('list', { name: 'Grupos del centro' });
    const fila = (await within(lista).findByText('Miércoles')).closest('li');
    if (fila === null) throw new Error('falta la fila');
    expect(within(fila).queryByRole('button', { name: 'Quitar grupo' })).not.toBeInTheDocument();
    expect(within(fila).getByText('Tiene sesiones: no se puede quitar.')).toBeInTheDocument();
  });
});
