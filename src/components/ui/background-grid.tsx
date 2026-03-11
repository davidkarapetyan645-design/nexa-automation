export function BackgroundGrid() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-[-12rem] h-[34rem] bg-[radial-gradient(circle_at_center,rgba(37,99,255,0.18),transparent_58%)] blur-3xl" />
      <div className="absolute inset-x-0 top-[22rem] h-[28rem] bg-[radial-gradient(circle_at_center,rgba(48,229,255,0.12),transparent_54%)] blur-3xl" />
      <div className="absolute inset-x-0 bottom-[-10rem] h-[28rem] bg-[radial-gradient(circle_at_center,rgba(155,107,255,0.14),transparent_58%)] blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_22%,transparent_82%,rgba(255,255,255,0.02))]" />
    </div>
  );
}
