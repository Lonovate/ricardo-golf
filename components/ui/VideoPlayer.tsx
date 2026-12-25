"use client";

import { useState } from "react";
import Image from "next/image";

interface VideoPlayerProps {
  src: string;
  poster: string;
  alt: string;
  type: "local" | "youtube" | "vimeo";
  playLabel: string;
}

export function VideoPlayer({ src, poster, alt, type, playLabel }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);

  if (playing && type === "youtube") {
    const videoId = src.includes("embed/")
      ? src.split("embed/")[1]?.split("?")[0]
      : src;
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-charcoal">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={alt}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  if (playing && type === "vimeo") {
    const videoId = src.split("/").pop();
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-charcoal">
        <iframe
          src={`https://player.vimeo.com/video/${videoId}?autoplay=1`}
          title={alt}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  if (playing && type === "local") {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-charcoal">
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          className="h-full w-full object-cover"
        >
          <track kind="captions" />
        </video>
      </div>
    );
  }

  return (
    <button
      onClick={() => setPlaying(true)}
      className="group relative aspect-video w-full overflow-hidden bg-charcoal cursor-pointer"
      aria-label={playLabel}
    >
      <Image
        src={poster}
        alt={alt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1200px"
      />
      <div className="absolute inset-0 bg-charcoal/30 transition-colors group-hover:bg-charcoal/20" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-cream/80 bg-cream/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
          <svg
            width="24"
            height="28"
            viewBox="0 0 24 28"
            fill="none"
            className="ml-1"
          >
            <path d="M24 14L0 28V0L24 14Z" fill="white" />
          </svg>
        </div>
      </div>
    </button>
  );
}
