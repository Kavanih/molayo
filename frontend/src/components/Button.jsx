import React from 'react';

export function Button({
  variant = 'primary',
  className = '',
  disabled,
  type = 'button',
  onClick,
  children
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-ink-400/50 disabled:opacity-50 disabled:pointer-events-none';

  const variants = {
    primary: 'bg-ink-900 text-white shadow-soft hover:shadow-glow',
    ghost: 'bg-transparent text-ink-900 hover:bg-ink-50',
    soft: 'bg-ink-50 text-ink-900 hover:bg-ink-100',
    danger: 'bg-red-600 text-white hover:bg-red-700'
  };

  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
