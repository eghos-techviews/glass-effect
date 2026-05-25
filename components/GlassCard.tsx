export default function GlassCard({ children }: { children?: React.ReactNode }) {
  return (
    <div
      style={{
        width: "389px",
        height: "244px",
        borderRadius: "16px",
        padding: "24px",
        gap: "8px",
        display: "flex",
        flexDirection: "column",
        background: "rgba(52, 70, 54, 0.05)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(52, 70, 54, 0.12)",
        boxSizing: "border-box",
      }}
    >
      {children}
    </div>
  );
}
