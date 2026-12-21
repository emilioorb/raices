import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { AvisoVersionNueva } from './AvisoVersionNueva';
import { type Actualizacion, ContextoDeActualizacion } from './contexto';

function renderizar(actualizacion: Actualizacion) {
  render(
    <ContextoDeActualizacion value={actualizacion}>
      <AvisoVersionNueva />
    </ContextoDeActualizacion>,
  );
}

describe('Aviso de versión nueva (ADR-0005)', () => {
  it('busca una versión nueva al mostrarse, sin activarla', () => {
    const actualizacion = { hayVersionNueva: false, buscar: vi.fn(), actualizar: vi.fn() };
    renderizar(actualizacion);

    expect(actualizacion.buscar).toHaveBeenCalledOnce();
    expect(actualizacion.actualizar).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: 'Actualizar' })).not.toBeInTheDocument();
  });

  it('con versión nueva, solo actualiza cuando quien conduce lo pide', async () => {
    const actualizacion = { hayVersionNueva: true, buscar: vi.fn(), actualizar: vi.fn() };
    renderizar(actualizacion);

    expect(screen.getByRole('heading', { name: 'Hay una versión nueva' })).toBeInTheDocument();
    expect(actualizacion.actualizar).not.toHaveBeenCalled();

    await userEvent.setup().click(screen.getByRole('button', { name: 'Actualizar' }));
    expect(actualizacion.actualizar).toHaveBeenCalledOnce();
  });
});
