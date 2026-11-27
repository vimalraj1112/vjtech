"use client";

import type { ReactNode } from "react";

interface RingButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  download?: boolean;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  innerClassName?: string;
}

/** Pill button with a spinning red/blue gradient border. */
export default function RingButton({
  children,
  href,
  onClick,
  download,
  external,
  type = "button",
  disabled,
  className = "",
  innerClassName = "",
}: RingButtonProps) {
  const content = (
    <>
      <span className="ring-btn-bg" aria-hidden="true" />
      <span className={`ring-btn-inner ${innerClassName}`}>{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={(e) => e.stopPropagation()}
        className={`ring-btn ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`ring-btn disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      {content}
    </button>
  );
}
