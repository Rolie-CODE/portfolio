// src/components/icons/SalvoIcon.tsx
import React from "react";

export const SalvoIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C9 7 4 9 4 14c0 3 3 6 8 6s8-3 8-6c0-5-5-7-8-12z" />
    <path
      d="M12 20c4 0 7-2.5 7-6 0-3-2.5-5-7-10-4.5 5-7 7-7 10 0 3.5 3 6 7 6z"
      opacity="0.7"
      fill="currentColor"
    />
  </svg>
);
