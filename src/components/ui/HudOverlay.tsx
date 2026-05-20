export default function HudOverlay() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(103,232,249,0.18),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(88,164,176,0.2),transparent_35%),linear-gradient(180deg,#000,#0f172a_40%,#111827)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-20 [background:repeating-linear-gradient(to_bottom,transparent_0px,transparent_2px,rgba(103,232,249,0.2)_3px)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 animate-pulse bg-[radial-gradient(circle_at_50%_120%,rgba(103,232,249,0.16),transparent_45%)]" />
    </>
  )
}
