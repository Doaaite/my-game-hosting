"use client";
import { useRef, useState } from "react";

export default function GameIframe({
  iframeUrl,
  onError,
}: {
  iframeUrl: string;
  onError?: () => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const openFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (containerRef.current.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      } else if ((containerRef.current as any).webkitRequestFullscreen) {
        (containerRef.current as any).webkitRequestFullscreen();
      }
      setIsFullscreen(true);
    } catch (e) {
      console.error("Fullscreen failed", e);
    }
  };

  const exitHandler = () => setIsFullscreen(false);
  if (typeof document !== "undefined") {
    document.onfullscreenchange = exitHandler;
  }

  const reloadIframe = () => {
    setFailed(false);
    setLoaded(false);
    if (iframeRef.current) iframeRef.current.src = iframeUrl;
  };

  // 🔗 زر المشاركة للـ iframeUrl
  const shareGameLink = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Play this game!",
          text: "Check out this game!",
          url: iframeUrl, // هنا رابط اللعبة مباشرة
        });
      } else {
        await navigator.clipboard.writeText(iframeUrl);
        alert("Game link copied!");
      }
    } catch (err) {
      console.error("Share failed", err);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[70vh] lg:h-[80vh] rounded-lg overflow-hidden"
    >
      {/* Loading state */}
      {!loaded && !failed && (
        <div className="absolute inset-0 flex items-center justify-center bg-black text-white">
          Loading...
        </div>
      )}

      {/* Error state */}
      {failed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black text-white gap-2">
          <div>Failed to load game.</div>
          <button
            onClick={reloadIframe}
            className="px-3 py-1 bg-indigo-600 rounded text-white text-sm"
          >
            Retry
          </button>
        </div>
      )}

      {/* Iframe */}
      <iframe
        ref={iframeRef}
        src={iframeUrl}
        title="Game"
        frameBorder="0"
        allow="fullscreen; autoplay"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          onError && onError();
        }}
        className="absolute inset-0 w-full h-full"
      />

      {/* Fullscreen + Share buttons */}
      <div className="absolute top-2 left-2 flex flex-col gap-2">
        <button
          onClick={openFullscreen}
          className="bg-white/80 px-2 py-1 rounded text-sm"
        >
          Fullscreen
        </button>

        <button
          onClick={shareGameLink}
          className="bg-blue-600 text-white px-2 py-1 rounded text-sm"
        >
          Share Game
        </button>
      </div>
    </div>
  );
}
