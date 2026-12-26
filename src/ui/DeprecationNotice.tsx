import { useEffect, useRef, useState } from 'react';
import {
  hasSeenDeprecationNotice,
  markDeprecationNoticeSeen,
} from '../services/persistence/deprecationNoticeSession.ts';
import { NEW_AUREA_LABEL, NEW_AUREA_URL } from './newAureaUrl.ts';
import './DeprecationNotice.css';

type DeprecationNoticeProps = {
  /** Skip the notice if it was already shown in this browser tab. */
  oncePerSession?: boolean;
};

export function DeprecationNotice({
  oncePerSession = false,
}: DeprecationNoticeProps) {
  const [isOpen, setIsOpen] = useState(
    () => !(oncePerSession && hasSeenDeprecationNotice()),
  );
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const primaryRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    if (!dialog.open) dialog.showModal();
    primaryRef.current?.focus();
    markDeprecationNoticeSeen();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      className="deprecation-notice"
      aria-labelledby="deprecation-notice-title"
      aria-describedby="deprecation-notice-message"
      // Focusable so that clicking the dialog or its backdrop keeps focus here.
      tabIndex={-1}
      onClose={() => setIsOpen(false)}
      // The editor's tool shortcuts listen on window; keep keystrokes in here.
      onKeyDown={(event) => event.stopPropagation()}
    >
      <div className="deprecation-notice-banner">Deprecated version</div>
      <div className="deprecation-notice-body">
        <h2 id="deprecation-notice-title">
          This version of Aurea is deprecated
        </h2>
        <p id="deprecation-notice-message">
          You are using Aurea Legacy. The new version of Aurea will be available
          at{' '}
          <a href={NEW_AUREA_URL} target="_blank" rel="noopener noreferrer">
            {NEW_AUREA_LABEL}
          </a>
          .
        </p>
        <div className="deprecation-notice-actions">
          <a
            ref={primaryRef}
            className="deprecation-notice-primary"
            href={NEW_AUREA_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Go to the new Aurea
          </a>
          <button
            type="button"
            className="deprecation-notice-dismiss"
            onClick={() => dialogRef.current?.close()}
          >
            Continue with legacy
          </button>
        </div>
      </div>
    </dialog>
  );
}
