import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';

export function Toast() {
  const { toast, dismissToast } = useProfile();

  if (!toast) return null;

  const Icon =
    toast.tone === 'error' ? AlertCircle : toast.tone === 'info' ? Info : CheckCircle2;

  return (
    <div
      key={toast.id}
      className={`toast toast--${toast.tone}`}
      role={toast.tone === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <Icon size={17} aria-hidden="true" />
      <span className="toast-message">{toast.message}</span>
      <button
        type="button"
        className="toast-close"
        onClick={dismissToast}
        aria-label="Dismiss notification"
      >
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  );
}
