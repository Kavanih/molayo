import React from 'react';
import logo from '../assets/molayo-logo.svg';

export function Logo({ className = 'h-7 w-auto' }) {
  return <img src={logo} alt="Molayo" className={className} loading="eager" />;
}
