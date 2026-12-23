"use client";

import { useEffect, useRef, useState } from "react";

// Mobile par laptop wala design poori screen mein fit karke dikhata ha
export function DesktopScaler({ children }: { children: React.ReactNode }) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const s = w < 1280 ? w / 1280 : 1;
      setScale(s);
      if (innerRef.current) {
        setHeight(innerRef.current.scrollHeight * s);
      }
    };
    update();
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    if (innerRef.current) observer.observe(innerRef.current);
    return () => {
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, []);

  if (scale === 1) return <>{children}</>;

  return (
    <div style={{ height, overflow: "hidden" }}>
      <div
        ref={innerRef}
        style={{
          width: 1280,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}