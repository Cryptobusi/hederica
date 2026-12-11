const GUARDRAILS = [
  {
    layer: "Epistemological Witness",
    rule: "Bilateral QR Co-Signing (?cosign=)",
    effect:
      "Unilateral claims cannot settle. Every deed requires two living witnesses in space and time, anchored by a SHA-256 fingerprint on Hedera Consensus Service (HCS).",
  },
  {
    layer: "Human & Ecological Floor",
    rule: "Floor-First Seniority",
    effect:
      "Foundational livelihood, essential care, and local ecological carrying capacity sit beneath all top-heavy claims and cannot be liquidated to satisfy external debt.",
  },
  {
    layer: "Temporal Boundary",
    rule: "Two-Generation Sunset",
    effect:
      "No balance, privilege, or obligation can harden into permanent dynastic extraction; clearing accounts remain anchored to the living generation.",
  },
  {
    layer: "Agent Oversight",
    rule: "Evidence-Earned Autonomy (Stages 1–4)",
    effect:
      "Automated clearing agents progress from Assistive to Governed Autonomy only after verified, dispute-free HCS history within user-set limits.",
  },
  {
    layer: "Non-Speculative Scope",
    rule: "Zero Tokenization · 0% Interest",
    effect:
      "Creo (0.02 Creo/deed, 25 Creo/day cap) is strictly a local-first, peer-attested mutual-credit unit—never a speculative token or debt instrument.",
  },
];

export default function HedericaCharterSection() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16 text-neutral-100 space-y-12">
      <header className="space-y-4 border-b border-neutral-800 pb-8">
        <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
          hederica.com · Cooperative Clearing Charter & Deployment Index
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Spectral Mode-Separation for Non-Extractive Mutual Credit
        </h1>
        <p className="text-neutral-300 text-base leading-relaxed">
          Modern accounting compresses household care, tool repair, watershed stewardship,
          neighborly aid, and commercial trade into one interest-bearing price stream. Hederica
          separates exchange into five bounded modes—<strong>Want, Did, Sell, Wish, Duty</strong>—so
          each settles at its natural human and ecological pace before recombining into a balanced
          local economy.
        </p>
      </header>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5">
          <div className="text-emerald-400 font-mono text-sm">0% Interest</div>
          <h2 className="font-semibold mt-1">Low-Pass Stability</h2>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
            Removing exponential compounding damps speculative spikes at the source, letting local
            imbalances dissipate gently across the network.
          </p>
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5">
          <div className="text-emerald-400 font-mono text-sm">0.02 Creo · 25/day Cap</div>
          <h2 className="font-semibold mt-1">Bounded Quanta</h2>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
            Per-person daily issuance ceilings prevent capture and hoarding while making everyday
            care and stewardship visible on the Seta tape.
          </p>
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5">
          <div className="text-emerald-400 font-mono text-sm">3-Party Clearing</div>
          <h2 className="font-semibold mt-1">Bilateral Decoupling</h2>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
            Obligations cancel directly across closed neighborhood reciprocity loops rather than
            accumulating against a central creditor.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Constitutional & Governance Guardrails</h2>
        <div className="overflow-x-auto border border-neutral-800 rounded-2xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-900 text-neutral-400 text-xs uppercase">
              <tr>
                <th className="px-4 py-3">Governance Layer</th>
                <th className="px-4 py-3">Charter Rule</th>
                <th className="px-4 py-3">Operational Effect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {GUARDRAILS.map((g) => (
                <tr key={g.layer} className="bg-neutral-950/60">
                  <td className="px-4 py-3 font-medium text-neutral-200">{g.layer}</td>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-400">{g.rule}</td>
                  <td className="px-4 py-3 text-xs text-neutral-300 leading-relaxed">{g.effect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 text-xs leading-relaxed">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-neutral-100">3-Step Local-First Onboarding</h3>
          <ol className="list-decimal list-inside space-y-1.5 text-neutral-300">
            <li>Initialize a client-side keypair and Seta v3 tape on <code className="text-emerald-400">lgme.app</code> with zero custodial registration.</li>
            <li>Set personal <code className="text-emerald-400">maxStageAllowed</code> (Stages 1–4) and trusted neighbor IDs.</li>
            <li>Co-sign a first bilateral deed via <code className="text-emerald-400">?cosign=</code> QR scan to anchor genesis proof on HCS.</li>
          </ol>
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-neutral-100">Dispute Resolution & Sidewalk Exit</h3>
          <ul className="list-disc list-inside space-y-1.5 text-neutral-300">
            <li>Zero asset seizure, compounding penalties, or credit blacklisting.</li>
            <li>Symmetric counter-attestation flags any disputed SHA-256 deed and pauses Stage 4 auto-clearing.</li>
            <li>Three uninvolved local peers mediate consensus reconciliation anchored to HCS; members may export JSON + SHA-256 and exit cleanly at any time.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
