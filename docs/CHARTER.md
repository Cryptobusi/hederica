# Hederica Cooperative Clearing Charter & Deployment Index

> **hederica.com · Spectral Mode-Separation for Non-Extractive Mutual Credit**

Modern accounting compresses household care, tool repair, watershed stewardship, neighborly aid, and commercial trade into one interest-bearing price stream. Hederica separates exchange into five bounded modes — **Want, Did, Sell, Wish, Duty** — so each settles at its natural human and ecological pace before recombining into a balanced local economy.

## Core Economic Parameters

| Parameter | Bound | Purpose |
| --- | --- | --- |
| **Interest Rate** | `0%` | Low-pass stability: removes exponential compounding so speculative spikes dissipate gently across the network. |
| **Deed Quantum & Cap** | `0.02 Creo / deed` · `25 Creo / day` | Bounded quanta: per-person daily issuance ceilings prevent capture and hoarding while making everyday care and stewardship visible on the Seta tape. |
| **Clearing Topology** | Multi-party (`3-party`) loops | Bilateral decoupling: obligations cancel directly across closed neighborhood reciprocity loops rather than accumulating against a central creditor. |

## Constitutional & Governance Guardrails

| Governance Layer | Charter Rule | Operational Effect |
| --- | --- | --- |
| **Epistemological Witness** | Bilateral QR Co-Signing (`?cosign=`) | Unilateral claims cannot settle. Every deed requires two living witnesses in space and time, anchored by a SHA-256 fingerprint on Hedera Consensus Service (HCS). |
| **Human & Ecological Floor** | Floor-First Seniority | Foundational livelihood, essential care, and local ecological carrying capacity sit beneath all top-heavy claims and cannot be liquidated to satisfy external debt. |
| **Temporal Boundary** | Two-Generation Sunset | No balance, privilege, or obligation can harden into permanent dynastic extraction; clearing accounts remain anchored to the living generation. |
| **Agent Oversight** | Evidence-Earned Autonomy (Stages 1–4) | Automated clearing agents progress from Assistive to Governed Autonomy only after verified, dispute-free HCS history within user-set limits. |
| **Non-Speculative Scope** | Zero Tokenization · 0% Interest | Creo (`0.02 Creo/deed`, `25 Creo/day` cap) is strictly a local-first, peer-attested mutual-credit unit — never a speculative token or debt instrument. |

## 3-Step Local-First Onboarding

1. Initialize a client-side keypair and Seta v3 tape on `lgme.app` with zero custodial registration.
2. Set personal `maxStageAllowed` (Stages 1–4) and trusted neighbor IDs.
3. Co-sign a first bilateral deed via `?cosign=` QR scan to anchor genesis proof on HCS.

## Dispute Resolution & Sidewalk Exit

- Zero asset seizure, compounding penalties, or credit blacklisting.
- Symmetric counter-attestation flags any disputed SHA-256 deed and pauses Stage 4 auto-clearing.
- Three uninvolved local peers mediate consensus reconciliation anchored to HCS; members may export JSON + SHA-256 and exit cleanly at any time.

## Deployment Index

- **App & Seta v3 Gate:** `lgme.app` (`src/v3/autonomy-gate.ts`, `src/lib/autonomyGate.ts`, `src/components/SetaV3DropIn.tsx`)
- **Cooperative Charter:** `hederica.com` (`/cooperative-charter`, `/charter`, `docs/CHARTER.md`, `src/components/HedericaCharterSection.tsx`)
- **Constitutional Book & Theory:** `egonomicanonymous.live` (`/spectral-architecture-of-balance`, `docs/thirdseat-rev2-spectral-balance.md`, `src/components/SpectralBalanceSection.tsx`)

---

*Draft charter and deployment index. Not legal advice. Not an offer. Not a mint. Floor stays senior.*
