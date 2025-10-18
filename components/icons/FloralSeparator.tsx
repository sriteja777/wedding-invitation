
import React from 'react';

export const FloralSeparator: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 200 20" xmlns="http://www.w3.org/2000/svg" {...props}>
    <line x1="0" y1="10" x2="70" y2="10" stroke="currentColor" strokeWidth="1"/>
    <path d="M 80 10 C 85 0, 95 0, 100 10 C 105 0, 115 0, 120 10" fill="none" stroke="currentColor" strokeWidth="1"/>
    <path d="M 85 10 C 90 20, 95 20, 100 10 C 105 20, 110 20, 115 10" fill="none" stroke="currentColor" strokeWidth="1"/>
    <circle cx="100" cy="10" r="3" fill="currentColor"/>
    <line x1="130" y1="10" x2="200" y2="10" stroke="currentColor" strokeWidth="1"/>
  </svg>
);
