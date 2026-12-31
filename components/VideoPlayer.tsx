"use client";

import { useEffect, useRef, useState } from "react";

interface VideoPlayerProps {
  src: string;
  title?: string;
}

export default function VideoPlayer({
  src,
  title = "Course Video",
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [speed, setSpeed] = useState(1);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const savedTime = localStorage.getItem(`video_position_${src}`);

    const handleLoaded = () => {
      if (savedTime) {
        video.currentTime = Number(savedTime);
      }
    };

    const handleTimeUpdate = () => {
      localStorage.setItem(
        `video_position_${src}`,
        String(video.currentTime)
      );
    };

    video.addEventListener("loadedmetadata", handleLoaded);
    video.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      video.removeEventListener("loadedmetadata", handleLoaded);
      video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [src]);

  const changeSpeed = (value: number) => {
    setSpeed(value);

    if (videoRef.current) {
      videoRef.current.playbackRate = value;
    }
  };

  const resetPosition = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      localStorage.removeItem(`video_position_${src}`);
      setSaved(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-purple-500/20 bg-[#101126]">
      <video
        ref={videoRef}
        src={src}
        controls
        playsInline
        className="aspect-video w-full bg-black"
        onLoadedMetadata={() => {
          setSaved(
            Number(localStorage.getItem(`video_position_${src}`) || 0) > 0
          );
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <h3 className="font-semibold text-white">{title}</h3>
          {saved && (
            <p className="mt-1 text-xs text-green-400">
              Previous playback position restored
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="video-speed" className="text-sm text-gray-300">
            Speed
          </label>

          <select
            id="video-speed"
            value={speed}
            onChange={(event) => changeSpeed(Number(event.target.value))}
            className="rounded-lg border border-purple-500/30 bg-[#1b1a35] px-3 py-2 text-sm text-white"
          >
            <option value="0.5">0.5x</option>
            <option value="0.75">0.75x</option>
            <option value="1">1x</option>
            <option value="1.25">1.25x</option>
            <option value="1.5">1.5x</option>
            <option value="2">2x</option>
          </select>

          <button
            type="button"
            onClick={resetPosition}
            className="rounded-lg border border-purple-500/30 px-3 py-2 text-sm text-purple-300 hover:bg-purple-500/10"
          >
            Restart
          </button>
        </div>
      </div>
    </div>
  );
}