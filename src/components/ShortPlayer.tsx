"use client";

import Image from "next/image";
import { useState } from "react";
import { external } from "@/components/links";

export function ShortPlayer({ videoId, label }: { videoId: string; label: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="short-player">
      {playing ? (
        <iframe
          title={label}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${label}`}>
          <Image src={`https://i.ytimg.com/vi/${videoId}/oar1.jpg`} alt="" width={306} height={544} unoptimized />
          <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
            <circle cx="24" cy="24" r="23" fill="#101318" fillOpacity=".88" stroke="#ffffff80" />
            <path d="M19 14 34 24 19 34Z" fill="white" />
          </svg>
        </button>
      )}
      <figcaption>
        {label}<br />
        <a className="proof" {...external} href={`https://www.youtube.com/shorts/${videoId}`}>Watch on YouTube ↗</a>
      </figcaption>
    </figure>
  );
}
