import { useState, useEffect, RefObject } from "react";

export type LookMode = "idle" | "left" | "right";

export function useAvatarBehavior(
  containerRef: RefObject<HTMLDivElement | null>,
  buffer = 50,
  exitDelay = 2000,
  blinkInterval = 2000
) {
  const [mode, setMode] = useState<LookMode>("idle");
  const [isBlinking, setIsBlinking] = useState(false);

  // ตรวจจับระยะเมาส์รอบกรอบรูปภาพ
  useEffect(() => {
    let exitTimer: NodeJS.Timeout | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const isNearFrame =
        e.clientX >= rect.left - buffer &&
        e.clientX <= rect.right + buffer &&
        e.clientY >= rect.top - buffer &&
        e.clientY <= rect.bottom + buffer;

      if (isNearFrame) {
        if (exitTimer) {
          clearTimeout(exitTimer);
          exitTimer = null;
        }
        const centerX = rect.left + rect.width / 2;
        setMode(e.clientX < centerX ? "left" : "right");
      } else if (!exitTimer) {
        exitTimer = setTimeout(() => {
          setMode("idle");
          exitTimer = null;
        }, exitDelay);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, [containerRef, buffer, exitDelay]);

  // ลูปกะพริบตา
  useEffect(() => {
    let blinkTimeout: NodeJS.Timeout;

    const interval = setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = setTimeout(() => setIsBlinking(false), 150);
    }, blinkInterval);

    return () => {
      clearInterval(interval);
      clearTimeout(blinkTimeout);
    };
  }, [blinkInterval]);

  return { mode, isBlinking };
}