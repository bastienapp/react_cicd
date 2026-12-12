// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from '../App.jsx';

afterEach(cleanup);

describe('Convertisseur de températures', () => {
  it('affiche la conversion initiale', () => {
    render(<App />);
    expect(screen.getByRole('status', { name: 'Résultat de la conversion' }).textContent).toBe('32 °F');
  });

  it('actualise le résultat quand la température change', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Température (°C)'), { target: { value: '100' } });
    expect(screen.getByRole('status', { name: 'Résultat de la conversion' }).textContent).toBe('212 °F');
  });

  it('permet de convertir dans le sens inverse', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Sens de conversion'), { target: { value: 'f-to-c' } });
    fireEvent.change(screen.getByLabelText('Température (°F)'), { target: { value: '32' } });
    expect(screen.getByRole('status', { name: 'Résultat de la conversion' }).textContent).toBe('0 °C');
  });

  it('ne convertit pas un champ vide', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Température (°C)'), { target: { value: '' } });
    expect(screen.getByRole('status', { name: 'Résultat de la conversion' }).textContent).toBe('—');
  });
});
