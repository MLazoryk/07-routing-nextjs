'use client';

import { useRouter } from 'next/navigation';
import css from './Modal.module.css';

export default function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const close = () => router.back();
  return (
    <div className={css.backdrop} onClick={close}>
      <div className={css.modal} onClick={(e) => e.stopPropagation()}>
        <button className={css.close} onClick={close}>
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
