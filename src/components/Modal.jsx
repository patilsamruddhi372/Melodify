import React from 'react';
import { X } from 'lucide-react';
import Button from './Button';

export default function Modal({ title, children, onClose, onSubmit, submitLabel = 'Save' }) {
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <header className="modal-head"><h2 id="modal-title">{title}</h2><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={19}/></button></header>
      <form onSubmit={onSubmit}>{children}<div className="modal-actions"><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit">{submitLabel}</Button></div></form>
    </section>
  </div>;
}
