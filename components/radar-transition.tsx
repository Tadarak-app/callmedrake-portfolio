"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export function RadarTransition({ active, onComplete }: { active: boolean; onComplete: () => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(onComplete, 3000);
    return () => window.clearTimeout(timer);
  }, [active, onComplete]);

  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [active]);

  if (!active || !mounted) return null;

  return createPortal(<div className="radar-transition" role="dialog" aria-modal="true" aria-label="Searching for Drake">
    <div className="radar-panel" aria-hidden="true">
      <div className="radar-map-texture"/>
      <div className="radar-scope"><span className="radar-ring radar-ring-outer"/><span className="radar-ring radar-ring-middle"/><span className="radar-ring radar-ring-inner"/><span className="radar-crosshair radar-crosshair-horizontal"/><span className="radar-crosshair radar-crosshair-vertical"/><span className="radar-sweep"/><span className="radar-center-dot"/></div>
      <p className="radar-search-label">SEARCHING FOR DRAKE<span className="radar-ellipsis">...</span></p>
      <span className="radar-coordinate radar-coordinate-a">N 31° 32′ 50″</span>
      <span className="radar-coordinate radar-coordinate-b">E 74° 21′ 31″</span>
      <span className="radar-signal"/>
    </div>
  </div>, document.body);
}
