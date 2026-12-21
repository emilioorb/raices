import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { renderizarApp } from '@/test/renderizar-app';

vi.mock('@/contenido', async () => ({ TEMAS: [(await import('@/test/tema-de-prueba')).TEMA_DE_PRUEBA] }));

async function hastaLaActividadCentral() {
  const usuario = userEvent.setup();
  await renderizarApp('/', async (base) => {
    await base.put('grupos', { id: 'lunes', nombre: 'Lunes', creadoEn: new Date().toISOString() });
  });
  await usuario.click(await screen.findByRole('button', { name: 'Empezar sesión con Lunes' }));
  await screen.findByRole('heading', { level: 1, name: 'Bienvenida' });
  await usuario.click(screen.getByRole('button', { name: 'Siguiente' }));
  await screen.findByRole('heading', { level: 1, name: 'Calentamiento' });
  await usuario.click(screen.getByRole('button', { name: 'Siguiente' }));
  await screen.findByRole('heading', { level: 1, name: 'Actividad central' });
  return usuario;
}

async function enLaActividadCentral() {
  const usuario = await hastaLaActividadCentral();
  await usuario.click(screen.getByRole('button', { name: 'Proyectar' }));
  return { usuario, proyeccion: await screen.findByRole('region', { name: 'Proyección' }) };
}

function apoyos() {
  return within(screen.getByRole('group', { name: 'Apoyos de la pregunta' }))
    .getAllByRole('button')
    .map((boton) => boton.textContent);
}

describe('escalera de apoyos en pantalla (RF-03)', () => {
  it('RF-03, criterio 1: la pregunta aparece en el peldaño 1, sin pista, opciones ni respuesta', async () => {
    const { proyeccion } = await enLaActividadCentral();

    expect(screen.getByText('Peldaño 1 de 4')).toBeInTheDocument();
    expect(within(proyeccion).getByText('¿Qué compraba usted en la pulpería?')).toBeInTheDocument();
    expect(within(proyeccion).getByText('Piense en lo que había sobre el mostrador.')).not.toBeVisible();
    expect(within(proyeccion).queryByText('Carrito')).not.toBeInTheDocument();
    expect(apoyos()).toEqual(['Dar pista', 'Mostrar respuesta']);
    expect(screen.getAllByText('Cuente usted lo que compraba de niña.')).toHaveLength(2);
  });

  it('RF-03, criterios 2 y 3: la pista se suma a la pregunta y después vienen dos opciones con imagen', async () => {
    const { usuario, proyeccion } = await enLaActividadCentral();

    await usuario.click(screen.getByRole('button', { name: 'Dar pista' }));
    await waitFor(() => {
      expect(within(proyeccion).getByText('Piense en lo que había sobre el mostrador.')).toBeVisible();
    });
    expect(within(proyeccion).getByText('¿Qué compraba usted en la pulpería?')).toBeInTheDocument();
    expect(apoyos()).toEqual(['Mostrar opciones', 'Mostrar respuesta']);

    await usuario.click(screen.getByRole('button', { name: 'Mostrar opciones' }));
    expect(await within(proyeccion).findByRole('img', { name: 'Una romana' })).toBeInTheDocument();
    expect(within(proyeccion).getByRole('img', { name: 'Un carrito de supermercado' })).toBeInTheDocument();
    expect(within(proyeccion).getByText('Romana')).toBeInTheDocument();
    expect(within(proyeccion).getByText('Carrito')).toBeInTheDocument();
  });

  it('RF-03, criterios 4 y 5: la respuesta se ve con su imagen y ya no hay apoyos, solo avanzar, repetir o retroceder', async () => {
    const { usuario, proyeccion } = await enLaActividadCentral();

    await usuario.click(screen.getByRole('button', { name: 'Mostrar respuesta' }));

    expect(await within(proyeccion).findByRole('img', { name: 'Una romana' })).toBeInTheDocument();
    expect(within(proyeccion).queryByText('Carrito')).not.toBeInTheDocument();
    expect(within(proyeccion).getByText('¿Quién pesaba en su pulpería?')).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Apoyos de la pregunta' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Saltar pregunta' })).not.toBeInTheDocument();
    for (const nombre of ['Siguiente', 'Repetir', 'Anterior']) {
      expect(screen.getByRole('button', { name: nombre })).toBeInTheDocument();
    }

    await usuario.click(screen.getByRole('button', { name: 'Repetir' }));
    expect(await screen.findByText('Peldaño 1 de 4')).toBeInTheDocument();
  });

  it('RF-03, criterio 6: saltar pasa a la siguiente pregunta sin mostrar la respuesta', async () => {
    const { usuario, proyeccion } = await enLaActividadCentral();

    await usuario.click(screen.getByRole('button', { name: 'Saltar pregunta' }));

    expect(await within(proyeccion).findByText('¿Con qué se pesaba el arroz?')).toBeInTheDocument();
    expect(screen.getByText('Peldaño 1 de 4')).toBeInTheDocument();
    expect(screen.getByText(/Pregunta 2 de 2/)).toBeInTheDocument();
  });

  it('el clicker sube la escalera peldaño a peldaño y después pasa de pregunta', async () => {
    const { usuario, proyeccion } = await enLaActividadCentral();

    await usuario.keyboard('{PageDown}');
    expect(await screen.findByText('Peldaño 2 de 4')).toBeInTheDocument();
    await usuario.keyboard('{PageDown}');
    expect(await screen.findByText('Peldaño 3 de 4')).toBeInTheDocument();
    await usuario.keyboard('{PageDown}');
    expect(await screen.findByText('Peldaño 4 de 4')).toBeInTheDocument();
    await usuario.keyboard('{PageDown}');
    expect(await within(proyeccion).findByText('¿Con qué se pesaba el arroz?')).toBeInTheDocument();
  });

  it('con teclado, al usar un apoyo el foco pasa a la acción principal nueva y no se pierde (WCAG 2.4.3)', async () => {
    const usuario = await hastaLaActividadCentral();

    await usuario.click(screen.getByRole('button', { name: 'Dar pista' }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Mostrar opciones' })).toHaveFocus();
    });

    await usuario.click(screen.getByRole('button', { name: 'Mostrar respuesta' }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Siguiente' })).toHaveFocus();
    });
  });
});
