import React from 'react';

const icons = {
  menu: (
    <path
      d="M4 7.5h16v2H4v-2Zm0 7h16v2H4v-2Zm0-3.5h16v2H4v-2Z"
      fill="currentColor"
    />
  ),
  close: (
    <path
      d="M6.3 5 12 10.7 17.7 5 19 6.3 13.3 12 19 17.7 17.7 19 12 13.3 6.3 19 5 17.7 10.7 12 5 6.3 6.3 5Z"
      fill="currentColor"
    />
  ),
  truck: (
    <path
      d="M5 16V8a2 2 0 0 1 2-2h8v10H5Zm10 0V9h4.2a2 2 0 0 1 1.6.8L23 12.6V16h-8Zm-8.2 6.2A2.2 2.2 0 1 0 6.8 18a2.2 2.2 0 0 0 0 4.4ZM19.2 22.2A2.2 2.2 0 1 0 19.2 18a2.2 2.2 0 0 0 0 4.4Z"
      fill="currentColor"
    />
  ),
  badge: (
    <path
      d="M12 2.8 14.6 5l3.4.5-1.7 3 1.7 3-3.4.5L12 14.2 9.4 12l-3.4-.5 1.7-3-1.7-3L9.4 5 12 2.8Zm0 3.1-1.7 1.5-2.2.3 1.1 2-.9 1.6 2.2.3L12 13l1.5-1.3 2.2-.3-.9-1.6 1.1-2-2.2-.3L12 5.9Z"
      fill="currentColor"
    />
  ),
  tag: (
    <path
      d="M10.4 3H5.8A2.8 2.8 0 0 0 3 5.8v4.6a3 3 0 0 0 .9 2.1l7.7 7.7a2.8 2.8 0 0 0 4 0l5.6-5.6a2.8 2.8 0 0 0 0-4L13.5 3.9A3 3 0 0 0 11.4 3h-1Zm-2.1 6.1a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"
      fill="currentColor"
    />
  ),
  lock: (
    <path
      d="M8 11V8.6A4 4 0 0 1 12 4.6a4 4 0 0 1 4 4V11h1.2A2.8 2.8 0 0 1 20 13.8v5.4A2.8 2.8 0 0 1 17.2 22H6.8A2.8 2.8 0 0 1 4 19.2v-5.4A2.8 2.8 0 0 1 6.8 11H8Zm2.2 0h3.6V8.6A1.8 1.8 0 0 0 12 6.8a1.8 1.8 0 0 0-1.8 1.8V11Z"
      fill="currentColor"
    />
  ),
  cart: (
    <path
      d="M7.2 6.5h-2V4.5h3.6l.6 2H21l-1.7 8.2a2.2 2.2 0 0 1-2.2 1.8H10.2a2.2 2.2 0 0 1-2.2-1.8L6.9 8.4 7.2 6.5Zm3.4 12.9a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Zm7.2 0a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z"
      fill="currentColor"
    />
  )
};

export function Icon({ name, className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {icons[name] || null}
    </svg>
  );
}
