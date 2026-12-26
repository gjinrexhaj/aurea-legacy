import { useState } from 'react';
import { NEW_AUREA_LABEL, NEW_AUREA_URL } from './newAureaUrl.ts';
import './DeprecationToast.css';

/** Shown every time the editor starts; stays until the user closes it. */
export function DeprecationToast() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="deprecation-toast" role="status">
      <div className="deprecation-toast-text">
        <strong>This version of Aurea is deprecated</strong>
        <span>
          New version:{' '}
          <a href={NEW_AUREA_URL} target="_blank" rel="noopener noreferrer">
            {NEW_AUREA_LABEL}
          </a>
        </span>
      </div>
      <button
        type="button"
        className="deprecation-toast-close"
        aria-label="Dismiss deprecation notice"
        onClick={() => setIsOpen(false)}
      >
        ×
      </button>
    </div>
  );
}
