/** Painted desert used before WebGL loads, on unsupported devices and for reduced motion. */
export default function HeroFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-obsidian">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_72%,rgba(193,140,72,0.22),transparent_55%)]" />
      <div className="absolute left-1/2 top-[38%] h-52 w-52 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,184,90,0.55),rgba(215,168,76,0.12)_45%,transparent_70%)] blur-xl animate-pulse-soft" />
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(to_top,#171513_8%,#403022_35%,#762A2B_68%,transparent)] opacity-80" />
      <div className="absolute -bottom-24 left-1/2 h-[60%] w-[140%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,#A84439,transparent_60%)] opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#171513_85%)]" />
    </div>
  )
}
