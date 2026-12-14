"use client";
import { useEffect, useState } from "react";

const f = (n) => Number(n.toFixed(2)); // round so server and client match

export default function Gauge() {
  const [v, setV] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setV(0.72), 300);
    return () => clearTimeout(t);
  }, []);
  const a = -120 + v * 240;
  const ticks = Array.from({ length: 41 }, (_, i) => i);
  return (
    <div
      className="gauge"
      onMouseEnter={() => setV(0.95)}
      onMouseLeave={() => setV(0.72)}
    >
      <svg viewBox="0 0 300 300" role="img" aria-label="Tachometer">
        {ticks.map((i) => {
          const r = ((-120 + i * 6) * Math.PI) / 180,
            big = i % 5 === 0,
            r1 = big ? 112 : 120;
          return (
            <line
              key={i}
              x1={f(150 + 132 * Math.sin(r))}
              y1={f(150 - 132 * Math.cos(r))}
              x2={f(150 + r1 * Math.sin(r))}
              y2={f(150 - r1 * Math.cos(r))}
              stroke={i > 32 ? "#e10600" : "#fff"}
              strokeWidth={big ? 3 : 1.2}
              opacity={big ? 1 : 0.5}
            />
          );
        })}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
          const r = ((-120 + i * 30) * Math.PI) / 180;
          return (
            <text
              key={i}
              x={f(150 + 92 * Math.sin(r))}
              y={f(150 - 92 * Math.cos(r) + 5)}
              fill="#fff"
              fontSize="14"
              textAnchor="middle"
              className="gt"
            >
              {i}
            </text>
          );
        })}
        <g
          style={{
            transform: `rotate(${a}deg)`,
            transformOrigin: "150px 150px",
            transition: "transform 1.4s cubic-bezier(.2,.9,.2,1)",
          }}
        >
          <polygon points="147,150 153,150 150,28" fill="#e10600" />
        </g>
        <circle
          cx="150"
          cy="150"
          r="14"
          fill="#111"
          stroke="#fff"
          strokeWidth="2"
        />
        <text
          x="150"
          y="215"
          textAnchor="middle"
          fill="#fff"
          fontSize="40"
          className="gt"
        >
          +{Math.round(v * 40)}%
        </text>
        <text
          x="150"
          y="238"
          textAnchor="middle"
          fill="#9a9a9a"
          fontSize="11"
          letterSpacing="3"
        >
          POWER GAIN · ILLUSTRATIVE
        </text>
      </svg>
    </div>
  );
}
