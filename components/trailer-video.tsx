"use client";

import Image from "next/image";
import { PlayIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrailerVideoProps {
  videoId: string;
  title: string;
  thumbnailSrc: string;
  thumbnailAlt?: string;
  duration?: string;
  className?: string;
}

export function TrailerVideo({
  videoId,
  title,
  thumbnailSrc,
  thumbnailAlt = "Video thumbnail",
  duration,
  className,
}: TrailerVideoProps) {
  return (
    <div className={cn("group relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-black", className)}>
      {/* 缩略图 */}
      <Image
        src={thumbnailSrc}
        alt={thumbnailAlt}
        fill
        unoptimized
        sizes="(max-width: 768px) 100vw, 400px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* 叠加渐变 — 让播放按钮更突出 */}
      <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/20" />

      {/* YouTube 播放按钮 */}
      <a
        href={`https://www.youtube.com/watch?v=${videoId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 flex flex-col items-center justify-center"
        aria-label={`Play ${title}`}
        onClick={(e) => {
          e.preventDefault();
          const iframe = document.createElement("iframe");
          iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
          iframe.title = title;
          iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
          iframe.allowFullscreen = true;
          iframe.className = "absolute inset-0 h-full w-full border-0";
          e.currentTarget.parentElement!.appendChild(iframe);
          // 隐藏缩略图层（保留结构用于无障碍）
          e.currentTarget.querySelectorAll("img, .play-overlay").forEach((el) => {
            (el as HTMLElement).style.display = "none";
          });
          e.currentTarget.style.display = "none";
        }}
      >
        {/* 播放按钮圆形 */}
        <span className="play-overlay flex h-16 w-16 items-center justify-center rounded-full bg-gold text-gold-foreground shadow-lg shadow-black/50 transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
          <PlayIcon
            className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8"
            aria-hidden="true"
          />
        </span>

        {/* 视频时长标签 */}
        {duration && (
          <span className="play-overlay mt-3 rounded-md bg-black/70 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
            {duration}
          </span>
        )}
      </a>
    </div>
  );
}
