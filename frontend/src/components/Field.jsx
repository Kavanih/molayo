import React from 'react';

export function Field({ label, hint, error, children }) {
  return (
    <div className="space-y-1">
      {label ? <div className="text-sm font-medium text-ink-900">{label}</div> : null}
      {children}
      {error ? <div className="text-xs text-red-700">{error}</div> : hint ? <div className="text-xs text-ink-600">{hint}</div> : null}
    </div>
  );
}

export function Input({ className = '', ...props }) {
  return (
    <input
      className={`w-full rounded-xl border border-ink-200 bg-white/80 px-3 py-2 text-sm text-ink-900 shadow-sm outline-none transition focus:border-ink-400 focus:ring-2 focus:ring-ink-400/30 ${className}`}
      {...props}
    />
  );
}

export function Textarea({ className = '', ...props }) {
  return (
    <textarea
      className={`w-full min-h-[96px] rounded-xl border border-ink-200 bg-white/80 px-3 py-2 text-sm text-ink-900 shadow-sm outline-none transition focus:border-ink-400 focus:ring-2 focus:ring-ink-400/30 ${className}`}
      {...props}
    />
  );
}

export function Select({ className = '', children, ...props }) {
  return (
    <select
      className={`w-full rounded-xl border border-ink-200 bg-white/80 px-3 py-2 text-sm text-ink-900 shadow-sm outline-none transition focus:border-ink-400 focus:ring-2 focus:ring-ink-400/30 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}
