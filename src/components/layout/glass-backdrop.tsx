/**
 * Drifting brand-colour backdrop behind the glass theme: soft navy, bronze, sky and sand light
 * moving slowly under the frosted panels, with a whisper of grain. Hidden in the classic theme.
 */
export default function GlassBackdrop() {
  return (
    <div aria-hidden className="glass-backdrop">
      <span className="glass-orb glass-orb-a" />
      <span className="glass-orb glass-orb-b" />
      <span className="glass-orb glass-orb-c" />
      <span className="glass-orb glass-orb-d" />
      <span className="glass-orb glass-orb-e" />
      <span className="glass-grain" />
    </div>
  )
}
