import React from 'react';

export default function PaperAirplaneIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      className={className + " text-white"}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M2.94 2.94a.75.75 0 01.82-.17l13 5.5a.75.75 0 010 1.38l-13 5.5A.75.75 0 012 14.75V3.25a.75.75 0 01.94-.31zM4 4.69v10.62l10.74-5.31L4 4.69z" />
    </svg>
  );
}
