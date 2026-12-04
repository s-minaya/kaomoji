import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from './App';

// POR QUÉ: `userEvent.setup()` instala un portapapeles simulado en
// `navigator.clipboard`, así podemos leer lo que se ha copiado.
function renderApp() {
  const user = userEvent.setup();
  render(<App />);
  return { user };
}

describe('App', () => {
  it('muestra los textos de la cabecera de la spec', () => {
    renderApp();

    expect(
      screen.getByRole('heading', { level: 1, name: 'Kaomojis' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Press start.')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Todos los kaomojis que necesitas, por categorías. Haz clic y se copian.',
      ),
    ).toBeInTheDocument();
  });

  it('copia el kaomoji al pulsarlo y muestra el aviso', async () => {
    const { user } = renderApp();

    await user.click(screen.getByRole('button', { name: 'Copiar kaomoji: oso' }));

    expect(await navigator.clipboard.readText()).toBe('ʕ•ᴥ•ʔ');
    expect(screen.getByText(/¡Copiado!/)).toBeInTheDocument();
  });

  it('muestra el plan B si el portapapeles falla', async () => {
    const { user } = renderApp();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('Denied'));

    await user.click(screen.getByRole('button', { name: 'Copiar kaomoji: oso' }));

    expect(
      screen.getByText('No he podido copiarlo. Mantén pulsado para copiarlo a mano.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('ʕ•ᴥ•ʔ', { selector: '.copy-toast__manual-copy' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Cerrar' }));
    expect(screen.queryByText(/No he podido copiarlo/)).not.toBeInTheDocument();
  });

  it('lleva el foco al aviso de error, lo cierra con Escape y devuelve el foco', async () => {
    const { user } = renderApp();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('Denied'));
    const bearCard = screen.getByRole('button', { name: 'Copiar kaomoji: oso' });

    await user.click(bearCard);
    expect(screen.getByRole('button', { name: 'Cerrar' })).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(screen.queryByText(/No he podido copiarlo/)).not.toBeInTheDocument();
    expect(bearCard).toHaveFocus();
  });

  it('vuelve a anunciar el aviso al copiar otro kaomoji con el aviso visible', async () => {
    const { user } = renderApp();

    await user.click(screen.getByRole('button', { name: 'Copiar kaomoji: oso' }));
    const firstMessage = screen.getByText(/¡Copiado!/);
    await user.click(screen.getByRole('button', { name: 'Copiar kaomoji: oso feliz' }));
    const secondMessage = screen.getByText(/¡Copiado!/);

    // POR QUÉ: un elemento nuevo dentro de la región aria-live es lo que
    // hace que el lector de pantalla lo anuncie otra vez.
    expect(secondMessage).not.toBe(firstMessage);
    expect(await navigator.clipboard.readText()).toBe('ʕ≧ᴥ≦ʔ');
  });

  it('busca sin tildes', async () => {
    const { user } = renderApp();

    await user.type(screen.getByLabelText('Buscar kaomojis'), 'corazon roto');

    expect(
      screen.getByRole('button', { name: 'Copiar kaomoji: con el corazón roto' }),
    ).toBeInTheDocument();
  });

  it('combina el filtro de categoría con la búsqueda', async () => {
    const { user } = renderApp();

    const bearFilter = screen.getByRole('button', { name: /^Osos/ });
    await user.click(bearFilter);
    await user.type(screen.getByLabelText('Buscar kaomojis'), 'feliz');

    expect(bearFilter).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('button', { name: 'Copiar kaomoji: oso feliz' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Copiar kaomoji: cara feliz' }),
    ).not.toBeInTheDocument();
  });

  it('muestra un mensaje amable si no hay resultados', async () => {
    const { user } = renderApp();

    await user.type(screen.getByLabelText('Buscar kaomojis'), 'dinosaurio');

    expect(screen.getByText('0 kaomojis')).toBeInTheDocument();
    expect(screen.getByText('Ese kaomoji todavía es un secreto.')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Propónmelo en GitHub/ }),
    ).toBeInTheDocument();
  });
});
