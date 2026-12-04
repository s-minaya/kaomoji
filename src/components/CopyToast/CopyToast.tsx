import { useEffect, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import type { CopyStatus } from '../../hooks/useCopyToClipboard';
import './CopyToast.scss';

interface CopyToastProps {
  copyStatus: CopyStatus;
  copiedText: string;
  copyCount: number;
  onClose: () => void;
}

function SuccessMessage() {
  return (
    <p className="copy-toast__box">
      ¡Copiado!{' '}
      {/* POR QUÉ: el lector de pantalla dice "¡Copiado!" y se salta el
          kaomoji, que si no leería símbolo a símbolo. */}
      <span className="copy-toast__kaomoji" aria-hidden="true">
        (๑˃ᴗ˂)ﻭ
      </span>
    </p>
  );
}

interface ErrorMessageProps {
  copiedText: string;
  onClose: () => void;
}

function ErrorMessage({ copiedText, onClose }: ErrorMessageProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // POR QUÉ: con teclado, el botón "Cerrar" quedaría al final de la página,
  // lejos del kaomoji que se ha intentado copiar. Al aparecer el aviso,
  // guardamos dónde estaba el foco (la tecla del kaomoji) y lo llevamos al
  // botón, para poder cerrarlo con Enter o con Escape.
  useEffect(() => {
    const focusedElement = document.activeElement;
    if (focusedElement instanceof HTMLElement) {
      previousFocusRef.current = focusedElement;
    }
    closeButtonRef.current?.focus();
  }, []);

  function handleClose() {
    onClose();
    // POR QUÉ: al cerrar, el foco vuelve a la tecla del kaomoji. Si no, se
    // perdería al desaparecer el botón y habría que empezar desde arriba.
    previousFocusRef.current?.focus();
  }

  // POR QUÉ: el evento de teclado se escucha solo en la caja del aviso (el
  // foco está dentro, en el botón), no en toda la página.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      handleClose();
    }
  }

  return (
    <div className="copy-toast__box copy-toast__box--error" onKeyDown={handleKeyDown}>
      <p>No he podido copiarlo. Mantén pulsado para copiarlo a mano.</p>
      {/* POR QUÉ: plan B. El kaomoji queda en un texto que se selecciona
          entero de un toque, para copiarlo con el menú del sistema. */}
      <p className="copy-toast__manual-copy">{copiedText}</p>
      <button
        ref={closeButtonRef}
        type="button"
        className="copy-toast__close"
        onClick={handleClose}
      >
        Cerrar
      </button>
    </div>
  );
}

function CopyToast({ copyStatus, copiedText, copyCount, onClose }: CopyToastProps) {
  // POR QUÉ: la región `aria-live` siempre está en la página, aunque esté
  // vacía. Si se creara a la vez que el mensaje, algunos lectores de
  // pantalla no lo anunciarían.
  // POR QUÉ `key={copyCount}`: si se copia otro kaomoji con el aviso aún
  // visible, el texto es el mismo y el lector no anunciaría nada. Con una
  // key nueva, React crea el mensaje de cero y el lector lo vuelve a leer.
  return (
    <div className="copy-toast" aria-live="polite">
      {copyStatus === 'success' && <SuccessMessage key={copyCount} />}
      {copyStatus === 'error' && (
        <ErrorMessage key={copyCount} copiedText={copiedText} onClose={onClose} />
      )}
    </div>
  );
}

export default CopyToast;
