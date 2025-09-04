// src/components/icons/SQLiteIcon.tsx
import React from "react";

export const SQLiteIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    fill="currentColor"
  >
    <circle cx="128" cy="128" r="128" fill="#003B57" />
    <circle cx="128" cy="128" r="116" fill="#003B57" />
    <path
      d="M128 32c-53 0-96 43-96 96s43 96 96 96 96-43 96-96-43-96-96-96zm0 176c-44.18 0-80-35.82-80-80s35.82-80 80-80 80 35.82 80 80-35.82 80-80 80z"
      fill="#fff"
    />
    <circle cx="128" cy="128" r="40" fill="#fff" />
    <circle cx="128" cy="128" r="24" fill="#003B57" />
    <path
      d="M88 88c0-8.84 7.16-16 16-16s16 7.16 16 16-7.16 16-16 16-16-7.16-16-16zm96 0c0-8.84 7.16-16 16-16s16 7.16 16 16-7.16 16-16 16-16-7.16-16-16z"
      fill="#fff"
    />
  </svg>
);
