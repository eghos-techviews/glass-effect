export default function GlassCard({ children }: { children?: React.ReactNode }) {
  const W = 389, H = 244, R = 16, s = 0.5;
  const r = R - s;

  // all corners sweep clockwise around the perimeter
  const arc = (x1: number, y1: number, x2: number, y2: number) =>
    `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;

  const bright = "rgba(255,255,255,0.18)";
  const dim    = "rgba(255,255,255,0.03)";

  return (
    <div className="glass-card">
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        aria-hidden="true"
      >
        

        
        <path d={arc(s, R, R, s)}                  fill="none" stroke={bright} strokeWidth={1} />
        
        <path d={`M ${R} ${s} L ${W-R} ${s}`}      fill="none" stroke={bright} strokeWidth={1} />
        
        <path d={arc(W-R, s, W-s, R)}              fill="none" stroke={dim}    strokeWidth={1} />
        
        <path d={`M ${W-s} ${R} L ${W-s} ${H-R}`}  fill="none" stroke={bright} strokeWidth={1} />
        
        <path d={arc(W-s, H-R, W-R, H-s)}          fill="none" stroke={bright} strokeWidth={1} />
        
        <path d={`M ${W-R} ${H-s} L ${R} ${H-s}`}  fill="none" stroke={bright} strokeWidth={1} />
        
        <path d={arc(R, H-s, s, H-R)}              fill="none" stroke={dim}    strokeWidth={1} />
        
        <path d={`M ${s} ${H-R} L ${s} ${R}`}      fill="none" stroke={bright} strokeWidth={1} />
      </svg>
      {children}
    </div>
  );
}
