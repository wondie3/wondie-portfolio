"use client";

import { useId, useRef, useState, type ReactNode } from "react";

/** A button that opens a large popup. The content is only rendered while it is open. */
export default function AllDialog({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const id = useId();
  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        className="btn ghost"
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          ref.current?.showModal();
        }}
      >
        {label}
      </button>
      <dialog
        ref={ref}
        className="alld"
        aria-labelledby={id}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {open && (
          <div className="alld-box">
            <header className="alld-head">
              <h3 id={id}>{title}</h3>
              <button type="button" className="alld-x" aria-label="Close" onClick={close}>
                &times;
              </button>
            </header>
            <div className="alld-body">{children}</div>
          </div>
        )}
      </dialog>
    </>
  );
}
