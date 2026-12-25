
import { useEffect, useRef } from "react";

function LightCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    function drawRibbon({
      start,
      top1,
      top2,
      end,
      bottom2,
      bottom1,
      colors,
      highlight = 0.7
    }) {
      const w = window.innerWidth;
      const h = window.innerHeight;

      const point = ([x, y]) => [x * w, y * h];

      const [sx, sy] = point(start);
      const [t1x, t1y] = point(top1);
      const [t2x, t2y] = point(top2);
      const [ex, ey] = point(end);
      const [b2x, b2y] = point(bottom2);
      const [b1x, b1y] = point(bottom1);

      const gradient = ctx.createLinearGradient(
        0, sy, w, ey
      );

      colors.forEach(([position, color]) => {
        gradient.addColorStop(position, color);
      });

      ctx.save();

      ctx.beginPath();
      ctx.moveTo(sx, sy);

      ctx.bezierCurveTo(t1x, t1y, t2x, t2y, ex, ey);
      ctx.bezierCurveTo(b2x, b2y, b1x, b1y, sx, sy);
      ctx.closePath();

      ctx.shadowColor = "rgba(130, 145, 255, 0.2)";
      ctx.shadowBlur = 28;
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.shadowBlur = 0;

      const shine = ctx.createLinearGradient(
        0, sy - 30, 0, ey + 30
      );

      shine.addColorStop(0, "rgba(255,255,255,0.02)");
      shine.addColorStop(0.35, "rgba(255,255,255,0.22)");
      shine.addColorStop(0.5, "rgba(255,255,255,0.04)");
      shine.addColorStop(1, "rgba(255,255,255,0.01)");

      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = shine;
      ctx.fill();

      ctx.globalCompositeOperation = "source-over";

      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(t1x, t1y, t2x, t2y, ex, ey);

      ctx.strokeStyle = `rgba(235, 240, 255, ${highlight})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.restore();
    }

    function render() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = "#070817";
      ctx.fillRect(0, 0, w, h);

      drawRibbon({
        start: [0.08, -0.12],
        top1: [0.18, 0.24],
        top2: [0.48, 0.25],
        end: [1.08, 0.48],
        bottom2: [0.72, 0.34],
        bottom1: [0.30, 0.38],
        colors: [
          [0, "rgba(100, 95, 220, 0.02)"],
          [0.25, "rgba(145, 130, 255, 0.28)"],
          [0.55, "rgba(105, 175, 255, 0.23)"],
          [0.8, "rgba(210, 190, 255, 0.18)"],
          [1, "rgba(100, 120, 255, 0.02)"]
        ]
      });

      drawRibbon({
        start: [-0.12, 0.55],
        top1: [0.22, 0.38],
        top2: [0.55, 0.83],
        end: [1.12, 0.57],
        bottom2: [0.72, 0.94],
        bottom1: [0.25, 0.55],
        colors: [
          [0, "rgba(100, 140, 255, 0.04)"],
          [0.3, "rgba(115, 165, 255, 0.24)"],
          [0.58, "rgba(175, 140, 255, 0.25)"],
          [0.82, "rgba(225, 160, 245, 0.18)"],
          [1, "rgba(120, 110, 255, 0.02)"]
        ]
      });

      drawRibbon({
        start: [-0.1, 0.94],
        top1: [0.25, 0.72],
        top2: [0.55, 1.08],
        end: [0.92, 1.12],
        bottom2: [0.6, 1.2],
        bottom1: [0.25, 0.91],
        colors: [
          [0, "rgba(90, 120, 255, 0.02)"],
          [0.4, "rgba(135, 125, 255, 0.2)"],
          [0.7, "rgba(195, 145, 255, 0.22)"],
          [1, "rgba(100, 120, 255, 0.02)"]
        ],
        highlight: 0.45
      });
    }

    render();
    window.addEventListener("resize", render);

    return () => {
      window.removeEventListener("resize", render);
    };
  }, []);

  return <canvas ref={canvasRef} className="light-canvas" />;
}

export default LightCanvas;
