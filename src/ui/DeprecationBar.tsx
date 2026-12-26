import { NEW_AUREA_LABEL, NEW_AUREA_URL } from './newAureaUrl.ts';
import './DeprecationBar.css';

/** Always-visible strip; render it after the page content so it can stick. */
export function DeprecationBar() {
  return (
    <aside className="deprecation-bar" aria-label="Deprecation notice">
      <strong>Deprecated</strong>
      <span>
        The new version of Aurea will be available at{' '}
        <a href={NEW_AUREA_URL} target="_blank" rel="noopener noreferrer">
          {NEW_AUREA_LABEL}
        </a>
      </span>
    </aside>
  );
}
