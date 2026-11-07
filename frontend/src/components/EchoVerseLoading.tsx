"use client";

import React from "react";
import { QuantumSwirl } from "./effects/QuantumSwirl";

export interface EchoVerseLoadingProps {
  size?: number;
  speed?: number;
  className?: string;
  onCanvasClick?: () => void;
}

/**
 * EchoVerseLoading
 *
 * Full-screen, pure black (#000000) minimal loading screen.
 * Displays only the exact Quantum Swirl animation from the reference,
 * centered horizontally and vertically across desktop, laptop, tablet, and mobile.
 *
 * Rules:
 * - Pure black background (#000000)
 * - 100vw x 100vh, no scrollbars, no layout overflow
 * - No text, no cards, no navbar, no buttons, no logos, no progress bars
 */
export function EchoVerseLoading({
  size = 562,
  speed = 50,
  className = "",
}: EchoVerseLoadingProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading EchoVerse"
      className={`fixed inset-0 w-screen h-screen bg-[#000000] overflow-hidden flex items-center justify-center z-50 select-none ${className}`}
      style={{
        margin: 0,
        padding: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "#000000",
        overflow: "hidden",
      }}
    >
      <div
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
        style={{
          width: "100vw",
          height: "100vh",
          backgroundColor: "#000000",
        }}
      >
        <QuantumSwirl
          background="#000000"
          size={size}
          speed={speed}
          style={{
            position: "absolute",
            inset: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "#000000",
          }}
        />
      </div>
    </div>
  );
}

export default EchoVerseLoading;

