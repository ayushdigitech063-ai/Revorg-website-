"use client";

import { useState } from "react";
import { Play, Video } from "lucide-react";

function extractYouTubeId(url) {
  if (!url) return null;
  const match = String(url).match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export default function BlogVideoPlayer({ videoUrl, coverImage, title }) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!videoUrl || typeof videoUrl !== "string" || !videoUrl.trim()) {
    return null;
  }

  const trimmedUrl = videoUrl.trim();
  const youtubeId = extractYouTubeId(trimmedUrl);

  // 1. Lightweight YouTube Facade: zero iframe/scripts loaded until user clicks Play
  if (youtubeId) {
    return (
      <div className="my-8 rounded-3xl overflow-hidden border border-[#e4ddcf] bg-[#0b351e] shadow-md">
        <div className="relative aspect-video w-full">
          {isPlaying ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title={title || "REVORG Blog Video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play video: ${title || "Blog Video"}`}
              className="group relative w-full h-full flex items-center justify-center cursor-pointer focus:outline-none"
            >
              <img
                src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
                alt={title || "Video thumbnail"}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
              <div className="relative z-10 w-16 h-16 rounded-full bg-[#0b351e]/90 border-2 border-[#c5b99f] text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                <Play className="w-7 h-7 fill-white ml-0.5" />
              </div>
              <span className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white text-[11px] font-medium">
                <Video className="w-3.5 h-3.5 text-[#c5b99f]" />
                Watch Video
              </span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // 2. Direct MP4 / Cloudinary Video: preload="none" ensures 0 bytes downloaded until user clicks Play
  return (
    <div className="my-8 rounded-3xl overflow-hidden border border-[#e4ddcf] bg-[#0b351e] shadow-md">
      <div className="relative aspect-video w-full">
        <video
          src={trimmedUrl}
          controls
          preload="none"
          poster={coverImage || "/images/hero/hero-banner-main.jpg"}
          playsInline
          className="w-full h-full object-cover"
        >
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
}
