
import { useEffect, useRef } from "react";

export default function CometCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!finePointer.matches || reducedMotion.matches) return;

    let frameId;
    let lastTime = 0;
    let points = [];
    let lastPoint = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const move = (event) => {
      const next = {
        x: event.clientX,
        y: event.clientY,
        life: 1,
      };

      // Avoid drawing long lines after large pointer jumps.
      if (
        lastPoint &&
        Math.hypot(
          next.x - lastPoint.x,
          next.y - lastPoint.y
        ) > 120
      ) {
        points = [];
      }

      points.push(next);
      if (points.length > 18) points.shift();

      lastPoint = next;
    };

    const clearTrail = () => {
      points = [];
      lastPoint = null;
    };

    const animate = (time) => {
      const delta = lastTime
        ? Math.min((time - lastTime) / 16.67, 3)
        : 1;

      lastTime = time;

      const width = window.innerWidth;
      const height = window.innerHeight;

      ctx.clearRect(0, 0, width, height);

      points.forEach((point) => {
        point.life -= 0.045 * delta;
      });

      points = points.filter((point) => point.life > 0);

      if (points.length > 1) {
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.shadowBlur = 5;
        ctx.shadowColor = "#a78bfa";
        ctx.lineWidth = 1.5;

        for (let i = 1; i < points.length; i++) {
          const a = points[i - 1];
          const b = points[i];

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);

          ctx.strokeStyle = `rgba(167,139,250,${
            Math.min(a.life, b.life) * 0.7
          })`;

          ctx.stroke();
        }

        ctx.restore();
      }

      frameId = requestAnimationFrame(animate);
    };

    resize();
    frameId = requestAnimationFrame(animate);

    window.addEventListener("pointermove", move, {
      passive: true,
    });
    window.addEventListener("pointerleave", clearTrail);
    window.addEventListener("blur", clearTrail);
    window.addEventListener("scroll", clearTrail, {
      passive: true,
    });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", clearTrail);
      window.removeEventListener("blur", clearTrail);
      window.removeEventListener("scroll", clearTrail);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 9999,
        pointerEvents: "none",
        background: "transparent",
        display: "block",
      }}
    />
  );
}
