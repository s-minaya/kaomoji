import { useEffect, useRef, useState } from 'react';

export type CopyStatus = 'idle' | 'success' | 'error';

// POR QUÉ: ~2 s es lo que pide la spec. Da tiempo a leer el aviso sin
// que se quede tapando la pantalla.
export const COPY_FEEDBACK_DURATION_MS = 2000;

interface UseCopyToClipboardResult {
  copyStatus: CopyStatus;
  copiedText: string;
  // POR QUÉ: cuenta cada aviso mostrado. Sirve para que el aviso se vuelva
  // a anunciar aunque el texto sea el mismo (ver CopyToast).
  copyCount: number;
  copyText: (text: string) => Promise<void>;
  resetCopyStatus: () => void;
}

async function writeToClipboard(text: string): Promise<void> {
  // OJO: la API del portapapeles solo existe en HTTPS o en localhost, y
  // algunos navegadores antiguos no la tienen. En ese caso lanzamos un
  // error para ir por el mismo camino que un permiso denegado (el plan B).
  if (!navigator.clipboard) {
    throw new Error('Clipboard API not available');
  }
  await navigator.clipboard.writeText(text);
}

export function useCopyToClipboard(): UseCopyToClipboardResult {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const [copiedText, setCopiedText] = useState('');
  const [copyCount, setCopyCount] = useState(0);
  const hideTimeoutRef = useRef<number | undefined>(undefined);
  // POR QUÉ: cada copia recibe un número. Si se pulsan dos kaomojis muy
  // seguidos, las dos escrituras en el portapapeles están "en vuelo" a la
  // vez y pueden terminar en cualquier orden. Solo cuenta la última.
  const latestRequestIdRef = useRef(0);

  function clearHideTimeout() {
    window.clearTimeout(hideTimeoutRef.current);
  }

  function resetCopyStatus() {
    clearHideTimeout();
    setCopyStatus('idle');
  }

  function showResult(status: CopyStatus, text: string) {
    // POR QUÉ: el temporizador se limpia justo antes de crear el nuevo,
    // y no al empezar la copia. Así nunca quedan dos temporizadores vivos
    // y un aviso antiguo no puede cerrar el nuevo antes de tiempo.
    clearHideTimeout();
    setCopiedText(text);
    setCopyStatus(status);
    setCopyCount((previousCount) => previousCount + 1);

    const isSuccess = status === 'success';
    if (isSuccess) {
      hideTimeoutRef.current = window.setTimeout(
        resetCopyStatus,
        COPY_FEEDBACK_DURATION_MS,
      );
    }
  }

  async function copyText(text: string) {
    latestRequestIdRef.current += 1;
    const requestId = latestRequestIdRef.current;

    try {
      await writeToClipboard(text);
      // OJO: si mientras esperábamos se ha copiado otro kaomoji, este
      // resultado ya no importa y no debe pisar el aviso del nuevo.
      if (requestId === latestRequestIdRef.current) {
        showResult('success', text);
      }
    } catch {
      // POR QUÉ: nunca fallamos en silencio. El aviso de error no se cierra
      // solo, para dar tiempo a copiar el kaomoji a mano.
      if (requestId === latestRequestIdRef.current) {
        showResult('error', text);
      }
    }
  }

  // POR QUÉ: si el componente desaparece, el temporizador no debe quedarse
  // vivo intentando cambiar un estado que ya no existe.
  useEffect(() => clearHideTimeout, []);

  return { copyStatus, copiedText, copyCount, copyText, resetCopyStatus };
}
