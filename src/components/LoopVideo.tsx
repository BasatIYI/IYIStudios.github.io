import { useEffect, useRef } from "react";

interface LoopVideoProps {
  src: string;
  poster?: string;
  label: string;
  className?: string;
}

/**
 * Muted looping clip that only plays while it is on screen and never plays
 * for visitors who asked the OS to reduce motion (they see the poster).
 * `preload="none"` keeps off-screen clips out of the initial page weight.
 */
export default function LoopVideo({ src, poster, label, className = "" }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            // Autoplay can be blocked (data saver, low power mode); the poster stays visible.
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      width={1920}
      height={1080}
      className={className}
      aria-label={label}
    />
  );
}
