"use client";

import { useEffect, useRef, useState } from "react";
import { Rotate3D } from "lucide-react";
import type { mountScene } from "./sculpture";

export function Visual({ index }: { index: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof mountScene>>();
  const active = useRef(index);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    active.current = index;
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
        {!ready && <div className="still" aria-hidden="true" />}
        <canvas
          ref={canvas}
          className={ready ? "live" : ""}
          tabIndex={ready ? 0 : -1}
          aria-label="Interactive 3D sculpture. Drag or use arrow keys to rotate."
        />
      </div>
      {ready && (
        <span className="hint">
          <Rotate3D size={17} strokeWidth={1.5} /> Drag to rotate
        </span>
      )}
    </div>
  );
}
