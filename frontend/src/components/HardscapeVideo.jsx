import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// The first hardscape project, start to finish. Self-hosted so it plays on
// the page without opening Instagram: muted, looping, inline, and only while
// it is on screen. Audio was stripped on purpose (the reel's music is not ours).
export const HARDSCAPE_REEL =
  "https://www.instagram.com/reel/Dewff8gRNqM/";

export function HardscapeVideo({ className = "", testid = "hardscape-video" }) {
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    const v = videoRef.current;
    if (!box || !v) return;
    // Respect reduced motion: show the poster and let the visitor press play.
    userPaused.current =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const play = () => {
      const p = v.play();
      if (p && p.catch) p.catch(() => setPlaying(false));
    };
    if (typeof IntersectionObserver === "undefined") {
      if (!userPaused.current) play();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !userPaused.current) play();
          else if (!e.isIntersecting) v.pause();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(box);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      const p = v.play();
      if (p && p.catch) p.catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <div
      ref={boxRef}
      className={`relative aspect-[9/16] bg-[#1F2E16] overflow-hidden border border-[#E2E4DD] shadow-[0_24px_60px_-28px_rgba(31,46,22,0.55)] ${className}`}
      data-testid={testid}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover block"
        width="540"
        height="960"
        poster="/photos/hardscape-first-project-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Time-lapse of Blandi Land's first hardscape project: marking out, digging, compacting the base and laying the patio slabs"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/photos/hardscape-first-project.mp4" type="video/mp4" />
      </video>
      <span className="absolute top-3 left-3 bg-white/95 text-[#242823] font-sub text-xs font-semibold uppercase tracking-widest px-2 py-1">
        Hardscaping · clip
      </span>
      <button
        type="button"
        onClick={toggle}
        className="absolute right-3 bottom-3 w-11 h-11 rounded-full bg-[#1F2E16]/80 text-white flex items-center justify-center hover:bg-[#1F2E16] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#B3C97F]"
        aria-label={playing ? "Pause video" : "Play video"}
        data-testid={`${testid}-toggle`}
      >
        {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
      </button>
    </div>
  );
}

export default HardscapeVideo;
