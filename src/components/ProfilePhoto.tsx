"use client";

import { useEffect, useRef, useState } from "react";

// Put your photo at public/images/vimal.jpg (portrait works best).
export const PROFILE_PHOTO = "/images/vimal.jpg";

interface ProfilePhotoProps {
  className?: string;
  /** Shown when the photo file is missing */
  fallbackClassName?: string;
}

export default function ProfilePhoto({
  className = "",
  fallbackClassName = "",
}: ProfilePhotoProps) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // The image can fail before React hydrates (so onError never fires);
  // detect that case on mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#1a0b0b] via-[#0f0f0f] to-[#0a1424] ${fallbackClassName || className}`}
        aria-hidden="true"
      >
        <span className="font-display text-[22vw] md:text-[12vw] leading-none text-stroke opacity-40 select-none">
          VJ
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={PROFILE_PHOTO}
      alt="Vimal"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
