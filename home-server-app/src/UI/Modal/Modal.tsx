import { useEffect, useRef, useState } from 'react';
import type { ModalProps } from './Modal.inteface';
import { createPortal } from 'react-dom';

function Modal({ children, isOpen, onClose, onKeyDown }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const onCloseRef = useRef(onClose);

  const [modalDiv] = useState(() => document.getElementById('modal')!);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onCloseRef.current?.();
    };

    dialog.addEventListener('close', handleClose);

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return createPortal(
    <dialog
      ref={dialogRef}
      className={
        'fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] bg-gray-900 border-none rounded-xl min-w-150 min-h-150 overflow-y-auto backdrop:bg-black backdrop:bg-opacity-50'
      }
      onKeyDown={onKeyDown}
    >
      {children}
    </dialog>,
    modalDiv
  );
}

export default Modal;
