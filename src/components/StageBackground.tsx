export function StageBackground() {
  // Pre-computed particle positions for visual consistency without hydration mismatch
  const particles = Array.from({ length: 40 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    top: `${(i * 53) % 100}%`,
    delay: `${(i % 10) * 0.6}s`,
    size: 2 + (i % 4),
  }));

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,oklch(0.06_0.06_270)_75%)]" />

      {/* Stage light rays */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2">
        <div className="h-[100vh] w-[140vw] origin-top opacity-40 [background:conic-gradient(from_180deg_at_50%_0%,transparent_0deg,oklch(0.82_0.16_85/0.3)_15deg,transparent_30deg,oklch(0.45_0.22_285/0.4)_60deg,transparent_90deg,oklch(0.82_0.16_85/0.25)_120deg,transparent_150deg,oklch(0.45_0.22_285/0.35)_180deg)]" />
      </div>

      {/* Sweeping light streak */}
      <div className="absolute inset-y-0 w-[30%] bg-gradient-to-r from-transparent via-[oklch(0.82_0.16_85/0.08)] to-transparent animate-ray-sweep" />

      {/* Particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[oklch(0.82_0.16_85)] animate-float-particle"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            boxShadow: "0 0 8px oklch(0.82 0.16 85 / 0.8)",
          }}
        />
      ))}
    </div>
  );
}
