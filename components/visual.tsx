"use client";

import { useEffect, useRef, useState } from "react";
import { Rotate3D, Layers, Minimize2 } from "lucide-react";
import type { mountScene } from "./sculpture";

export function Visual({ index }: { index: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof mountScene>>();
  const active = useRef(index);
  const [expanded, setExpanded] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    active.current = index;
    setExpanded(false);
    scene.current?.expand(false);
    scene.current?.select(index);
    canvas.current?.animate(
      [
        { opacity: 0.08, transform: "scale(.84) rotate(-12deg)" },
        { opacity: 1, transform: "none" },
      ],
      {
        duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600,
        easing: "cubic-bezier(.22,1,.36,1)",
      },
    );
  }, [index]);

  useEffect(() => {
    let disposed = false;
    const node = canvas.current!;
    const lost = () => setReady(false);
    const restored = () => setReady(true);
    node.addEventListener("webglcontextlost", lost);
    node.addEventListener("webglcontextrestored", restored);
    if (
      node.getContext("webgl2", {
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: matchMedia("(prefers-reduced-motion: reduce)").matches,
      })
    ) {
      import("./sculpture")
        .then(({ mountScene }) => {
          if (!disposed) scene.current = mountScene(node, active.current, restored);
        })
        .catch(lost);
    }
    return () => {
      disposed = true;
      node.removeEventListener("webglcontextlost", lost);
      node.removeEventListener("webglcontextrestored", restored);
      scene.current?.destroy();
      scene.current = undefined;
    };
  }, []);

  return (
    <div className="visual">
      <div className="orb">
        {index === 0 && (
          <svg className="orbit" viewBox="0 0 600 600" aria-hidden="true">
            <circle cx="300" cy="300" r="239" stroke="#b9dbff36" />
            <circle
              cx="300"
              cy="300"
              r="253"
              stroke="#b9dbff68"
              strokeDasharray="1 10"
              strokeWidth="5"
            />
            <circle cx="300" cy="300" r="265" stroke="#b9dbff18" />
            <g className="orbit-track">
              <circle
                cx="300"
                cy="300"
                r="239"
                stroke="#ff7929"
                strokeDasharray="60 690.84"
                transform="rotate(-30 300 300)"
              />
              <circle cx="539" cy="300" r="4" fill="#ff8b42" transform="rotate(-30 300 300)" />
              <circle cx="61" cy="300" r="4" fill="#ff8b42" transform="rotate(-30 300 300)" />
            </g>
            <path
              d="M38 118v-18h18 M544 100h18v18 M38 482v18h18 M544 500h18v-18"
              stroke="#b9dbff60"
            />
          </svg>
        )}
        {!ready && <div className="still" aria-hidden="true" />}
        <canvas
          ref={canvas}
          className={ready ? "live" : ""}
          tabIndex={ready ? 0 : -1}
          aria-label="Interactive 3D sculpture. Drag or use arrow keys to rotate."
        />
      </div>
      {ready && (
        <div className="hint">
          <Rotate3D size={17} strokeWidth={1.5} /> Drag to rotate
          {index === 0 && (
            <button
              aria-pressed={expanded}
              onClick={() => {
                scene.current?.expand(!expanded);
                setExpanded(!expanded);
              }}
            >
              {expanded ? <Minimize2 size={15} /> : <Layers size={15} />}{" "}
              {expanded ? "Collapse" : "Expand layers"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
