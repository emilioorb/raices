import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App', () => {
  it('muestra el nombre del programa y la frase de RN-08', async () => {
    render(<App />);

    expect(await screen.findByRole('heading', { level: 1, name: 'Raíces' })).toBeInTheDocument();
    expect(screen.getByText(/inspirado en los principios de la CST/)).toBeInTheDocument();
  });
});
