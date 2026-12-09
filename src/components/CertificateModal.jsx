import { useEffect, useRef, useState } from 'react';
import './CertificateViewer.css';

export default function CertificateModal({ certificate, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [zoomed, setZoomed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    if (!dialog) return undefined;
    dialog.showModal();
    closeRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="certificate-viewer"
      aria-labelledby="modal-cert-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
              event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
        }
      }}
    >
      <header className="certificate-viewer-header">
        <div>
          <h3 id="modal-cert-title">{certificate.title}</h3>
          <p>{[certificate.issuer, certificate.distinction].filter(Boolean).join(' · ')}</p>
        </div>
        <button ref={closeRef} type="button" className="modal-close-btn" onClick={onClose} aria-label="Close certificate preview">
          ×
        </button>
      </header>

      <div className="certificate-viewer-body">
        {certificate.image && !imageFailed ? (
          <>
            <div className="certificate-viewer-actions">
              <button type="button" className="btn-secondary" onClick={() => setZoomed((value) => !value)}>
                {zoomed ? 'Fit image' : 'Zoom in'}
              </button>
              <a href={certificate.image} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Open original <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div
              className={`certificate-viewer-image${zoomed ? ' is-zoomed' : ''}`}
              tabIndex={zoomed ? 0 : undefined}
              role={zoomed ? 'region' : undefined}
              aria-label={zoomed ? 'Zoomed certificate image. Scroll to inspect.' : undefined}
            >
              <img
                src={certificate.image}
                alt={certificate.imageAlt || certificate.title}
                onError={() => setImageFailed(true)}
              />
            </div>
          </>
        ) : (
          <p role="status">The certificate image couldn’t be loaded. Its details are available below.</p>
        )}

        <dl className="certificate-viewer-details">
          {[
            ['Date', certificate.completionDate || certificate.date],
            ['Recognition / score', certificate.score],
            ['Status', certificate.status],
          ].filter(([, value]) => value).map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        {certificate.description && <p className="modal-section-content">{certificate.description}</p>}
        {certificate.skillsHighlighted?.length > 0 && (
          <div className="certificate-viewer-tags" aria-label="Skills">
            {certificate.skillsHighlighted.map((skill) => <span key={skill} className="tech-tag">{skill}</span>)}
          </div>
        )}
        {certificate.credentialUrl && (
          <a href={certificate.credentialUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            Verify credential <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </dialog>
  );
}
