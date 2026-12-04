import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { COPY_FEEDBACK_DURATION_MS, useCopyToClipboard } from './useCopyToClipboard';

const TEST_KAOMOJI = 'ʕ•ᴥ•ʔ';

// POR QUÉ: jsdom no trae portapapeles. Lo simulamos con una función que
// podemos hacer que funcione o que falle en cada test.
function mockClipboard(writeText: (text: string) => Promise<void>) {
  vi.stubGlobal('navigator', { clipboard: { writeText } });
}

describe('useCopyToClipboard', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('copia el texto y vuelve a "idle" pasados unos segundos', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    mockClipboard(writeText);
    const { result } = renderHook(() => useCopyToClipboard());

    await act(() => result.current.copyText(TEST_KAOMOJI));

    expect(writeText).toHaveBeenCalledWith(TEST_KAOMOJI);
    expect(result.current.copyStatus).toBe('success');
    expect(result.current.copiedText).toBe(TEST_KAOMOJI);

    act(() => {
      vi.advanceTimersByTime(COPY_FEEDBACK_DURATION_MS);
    });
    expect(result.current.copyStatus).toBe('idle');
  });

  it('pasa a "error" si el navegador deniega el permiso', async () => {
    mockClipboard(vi.fn().mockRejectedValue(new Error('Permission denied')));
    const { result } = renderHook(() => useCopyToClipboard());

    await act(() => result.current.copyText(TEST_KAOMOJI));

    expect(result.current.copyStatus).toBe('error');
    expect(result.current.copiedText).toBe(TEST_KAOMOJI);
  });

  it('pasa a "error" si el navegador no tiene portapapeles', async () => {
    vi.stubGlobal('navigator', {});
    const { result } = renderHook(() => useCopyToClipboard());

    await act(() => result.current.copyText(TEST_KAOMOJI));

    expect(result.current.copyStatus).toBe('error');
  });

  it('el aviso de error no se cierra solo', async () => {
    mockClipboard(vi.fn().mockRejectedValue(new Error('Permission denied')));
    const { result } = renderHook(() => useCopyToClipboard());

    await act(() => result.current.copyText(TEST_KAOMOJI));
    act(() => {
      vi.advanceTimersByTime(COPY_FEEDBACK_DURATION_MS * 3);
    });

    expect(result.current.copyStatus).toBe('error');
  });
});

// POR QUÉ: una promesa que resolvemos o rechazamos cuando queramos, para
// simular escrituras en el portapapeles que tardan y terminan desordenadas.
function createControlledPromise() {
  let resolvePromise: () => void = () => {};
  let rejectPromise: (error: Error) => void = () => {};
  const promise = new Promise<void>((resolve, reject) => {
    resolvePromise = resolve;
    rejectPromise = reject;
  });
  return { promise, resolvePromise, rejectPromise };
}

describe('useCopyToClipboard con dos copias seguidas', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('ignora un fallo tardío de la copia anterior', async () => {
    const firstWrite = createControlledPromise();
    const writeText = vi
      .fn()
      .mockReturnValueOnce(firstWrite.promise)
      .mockResolvedValueOnce(undefined);
    mockClipboard(writeText);
    const { result } = renderHook(() => useCopyToClipboard());

    let firstCopy: Promise<void> = Promise.resolve();
    act(() => {
      firstCopy = result.current.copyText('(T_T)');
    });
    await act(() => result.current.copyText(TEST_KAOMOJI));
    await act(async () => {
      firstWrite.rejectPromise(new Error('Permission denied'));
      await firstCopy;
    });

    expect(result.current.copyStatus).toBe('success');
    expect(result.current.copiedText).toBe(TEST_KAOMOJI);
  });

  it('no cierra el aviso nuevo con el temporizador de la copia anterior', async () => {
    const firstWrite = createControlledPromise();
    const secondWrite = createControlledPromise();
    const writeText = vi
      .fn()
      .mockReturnValueOnce(firstWrite.promise)
      .mockReturnValueOnce(secondWrite.promise);
    mockClipboard(writeText);
    const { result } = renderHook(() => useCopyToClipboard());

    let firstCopy: Promise<void> = Promise.resolve();
    let secondCopy: Promise<void> = Promise.resolve();
    act(() => {
      firstCopy = result.current.copyText('(T_T)');
      secondCopy = result.current.copyText(TEST_KAOMOJI);
    });

    // Las dos escrituras terminan con 1 s de diferencia.
    await act(async () => {
      firstWrite.resolvePromise();
      await firstCopy;
    });
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    await act(async () => {
      secondWrite.resolvePromise();
      await secondCopy;
    });

    // A los 2 s de la primera, el aviso de la segunda sigue visible.
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(result.current.copyStatus).toBe('success');
    expect(result.current.copiedText).toBe(TEST_KAOMOJI);

    // Y se cierra a los 2 s de la segunda.
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(result.current.copyStatus).toBe('idle');
  });

  it('cuenta cada aviso para poder volver a anunciarlo', async () => {
    mockClipboard(vi.fn().mockResolvedValue(undefined));
    const { result } = renderHook(() => useCopyToClipboard());

    await act(() => result.current.copyText(TEST_KAOMOJI));
    await act(() => result.current.copyText(TEST_KAOMOJI));

    expect(result.current.copyCount).toBe(2);
  });
});
