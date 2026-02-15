"use client";

import React from "react";
import PodcastPlatform from "@/components/podcast/PodcastPlatform";

export default function Home() {
  const [scale, setScale] = React.useState(1);

  React.useEffect(() => {
    const updateScale = () => {
      const width = window.innerWidth || 1920;
      const nextScale = Math.min(width / 1920, 1);
      setScale(nextScale);
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <div className="min-h-screen bg-[#161412] flex justify-center">
      <div
        style={{
          width: 1920 * scale,
          height: 5850 * scale,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: 1920,
            height: 5850,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <PodcastPlatform />
        </div>
      </div>
    </div>
  );
}
