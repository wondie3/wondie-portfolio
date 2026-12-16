"use client";

import { useRef, useState } from "react";

export default function CvViewer({ href, label = "View CV" }: { href: string; label?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => ref.current?.close();

  function show() {
    const nav = navigator as Navigator & { pdfViewerEnabled?: boolean };
    // Phones and browsers without an inline PDF viewer: open the PDF in a new tab instead.
    if (window.matchMedia("(max-width: 700px)").matches || nav.pdfViewerEnabled === false) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }
    setOpen(true);
    ref.current?.showModal();
  }

  return (
    <>
      <button type="button" className="btn ghost" aria-haspopup="dialog" onClick={show}>
        {label}
      </button>
      <dialog
        ref={ref}
        className="alld cv-dlg"
        aria-label="Curriculum vitae"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {open && (
          <div className="alld-box cv-box">
            <header className="alld-head">
              <h3>Curriculum vitae</h3>
              <div className="alld-actions">
                <a className="btn primary sm" href={href} download>
                  Download
                </a>
                <a className="btn ghost sm" href={href} target="_blank" rel="noopener noreferrer">
                  Open in new tab
                </a>
                <button type="button" className="alld-x" aria-label="Close" onClick={close}>
                  &times;
                </button>
              </div>
            </header>
            <iframe className="cv-frame" src={href + "#view=FitH"} title="Curriculum vitae" />
          </div>
        )}
      </dialog>
    </>
  );
}
