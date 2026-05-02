import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const PoolVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Slow camera drift
  const panX = interpolate(frame, [0, durationInFrames], [-2, 2], { extrapolateRight: "clamp" });
  const panY = interpolate(frame, [0, durationInFrames], [-1, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(frame, [0, durationInFrames], [1.05, 1.12], { extrapolateRight: "clamp" });

  // Water caustic parameters
  const time = frame / fps;

  return (
    <AbsoluteFill>
      {/* Deep pool gradient background */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate(${panX}%, ${panY}%)`,
          background: `
            radial-gradient(ellipse at 50% 30%, hsl(195, 85%, 55%) 0%, hsl(200, 75%, 40%) 30%, hsl(210, 70%, 25%) 60%, hsl(215, 65%, 15%) 100%)
          `,
        }}
      />

      {/* Animated water caustics layer 1 */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate(${panX}%, ${panY}%)`,
          opacity: 0.35,
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          {Array.from({ length: 18 }).map((_, i) => {
            const baseX = (i % 6) * 320 + 160;
            const baseY = Math.floor(i / 6) * 360 + 180;
            const phase = i * 0.7;
            const x = baseX + Math.sin(time * 0.8 + phase) * 60;
            const y = baseY + Math.cos(time * 0.6 + phase * 1.3) * 40;
            const r = 120 + Math.sin(time * 0.5 + i) * 40;
            const opacity = 0.15 + Math.sin(time * 0.7 + i * 0.5) * 0.1;

            return (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx={r}
                ry={r * 0.7}
                fill="hsla(190, 90%, 70%, 1)"
                opacity={opacity}
                style={{ filter: "blur(40px)" }}
              />
            );
          })}
        </svg>
      </AbsoluteFill>

      {/* Animated water caustics layer 2 - brighter, sharper */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate(${panX * 1.2}%, ${panY * 0.8}%)`,
          opacity: 0.25,
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          {Array.from({ length: 24 }).map((_, i) => {
            const baseX = (i % 8) * 240 + 120;
            const baseY = Math.floor(i / 8) * 360 + 180;
            const phase = i * 1.1;
            const x = baseX + Math.cos(time * 1.1 + phase) * 80;
            const y = baseY + Math.sin(time * 0.9 + phase * 0.7) * 50;
            const w = 80 + Math.cos(time * 0.6 + i * 0.8) * 30;
            const h = 40 + Math.sin(time * 0.8 + i) * 15;
            const rotation = Math.sin(time * 0.4 + i * 0.3) * 45;
            const opacity = 0.2 + Math.sin(time * 0.9 + i * 0.6) * 0.15;

            return (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx={w}
                ry={h}
                fill="hsla(185, 95%, 80%, 1)"
                opacity={opacity}
                transform={`rotate(${rotation} ${x} ${y})`}
                style={{ filter: "blur(25px)" }}
              />
            );
          })}
        </svg>
      </AbsoluteFill>

      {/* Light rays from surface */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate(${panX}%, ${panY}%)`,
          opacity: 0.12,
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          {Array.from({ length: 8 }).map((_, i) => {
            const x = 200 + i * 220;
            const sway = Math.sin(time * 0.3 + i * 0.9) * 30;
            const opacity = 0.3 + Math.sin(time * 0.5 + i * 0.7) * 0.2;
            const width = 60 + Math.sin(time * 0.4 + i) * 20;

            return (
              <polygon
                key={i}
                points={`${x + sway - width / 2},0 ${x + sway + width / 2},0 ${x + sway * 2 + width},1080 ${x + sway * 2 - width},1080`}
                fill="hsla(190, 80%, 75%, 1)"
                opacity={opacity}
                style={{ filter: "blur(30px)" }}
              />
            );
          })}
        </svg>
      </AbsoluteFill>

      {/* Subtle sparkle highlights */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate(${panX}%, ${panY}%)`,
          opacity: 0.6,
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          {Array.from({ length: 30 }).map((_, i) => {
            const x = ((i * 317 + 100) % 1920);
            const y = ((i * 211 + 50) % 1080);
            const flickerPhase = i * 2.3;
            const opacity = Math.max(0, Math.sin(time * 2.5 + flickerPhase) * 0.8 - 0.3);
            const r = 2 + Math.sin(time * 1.5 + i) * 1.5;

            return (
              <circle
                key={i}
                cx={x + Math.sin(time * 0.5 + i) * 15}
                cy={y + Math.cos(time * 0.4 + i) * 10}
                r={r}
                fill="hsla(180, 100%, 95%, 1)"
                opacity={opacity}
                style={{ filter: "blur(1px)" }}
              />
            );
          })}
        </svg>
      </AbsoluteFill>

      {/* Gentle ripple rings */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate(${panX}%, ${panY}%)`,
          opacity: 0.08,
        }}
      >
        <svg width="100%" height="100%" viewBox="0 0 1920 1080">
          {Array.from({ length: 5 }).map((_, i) => {
            const cx = 400 + i * 300;
            const cy = 300 + (i % 3) * 250;
            const rippleTime = (time + i * 1.5) % 4;
            const r = rippleTime * 100;
            const opacity = Math.max(0, 1 - rippleTime / 4);

            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke="hsla(190, 80%, 80%, 1)"
                strokeWidth={2}
                opacity={opacity}
                style={{ filter: "blur(3px)" }}
              />
            );
          })}
        </svg>
      </AbsoluteFill>

      {/* Bottom depth gradient */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(to top, hsla(215, 70%, 10%, 0.5) 0%, transparent 40%)",
        }}
      />
    </AbsoluteFill>
  );
};
