# Phase 5 · Scale, responsibility and capstone (weeks 23–26)

**Goal:** run AI as a dependable product at scale, govern it responsibly, and pull everything together in a capstone on a real product with real users.

**Portfolio:** capstone (FamCircle Smart Safety) across weeks 23–26, then portfolio packaging. See [portfolio/C-famcircle-smart-safety.md](../portfolio/C-famcircle-smart-safety.md).

| Week | Concepts | Code walk-through | Apply / checkpoint |
|---|---|---|---|
| **23 · Governance and regulation** | Risk tiers and the EU AI Act; India's Digital Personal Data Protection Act, 2023; the NIST AI Risk Management Framework; consent, purpose limitation and data minimisation; model cards and system cards; incident response | Read a model card and a system card from a major lab; find what's missing. | **Capstone starts:** problem brief, consent and privacy design. |
| **24 · LLMOps and observability** | Tracing; prompt and model versioning; evaluation in CI (every change re-runs the eval suite); online monitoring (quality, drift, cost, latency); feedback loops; fallbacks when a provider is down | Read a trace of one request through a production LLM app. | Capstone: build, with eval suite and monitoring plan. |
| **25 · Red-teaming and launch** | Red-team planning; abuse and misuse cases; staged rollout; kill switches; launch metrics and review; communicating limitations to users | Run the capstone red-team script; read the findings. | Capstone: red-team report, launch plan, go/no-go memo. |
| **26 · Portfolio and story** | Turning projects into a narrative; talking to executives vs. engineers; what I'd do differently | — | Portfolio README polished, a 10-minute talk recorded, and a final expert-panel drill. |

## Resources

- **NIST AI Risk Management Framework** (AI RMF 1.0) and its *Playbook*: the "Map, Measure, Manage, Govern" structure.
- **EU AI Act**: an official summary of risk categories and obligations (not the full legal text).
- **India's Digital Personal Data Protection Act, 2023**: a reputable summary (e.g. from MeitY or PRS Legislative Research).
- **Microsoft, *Guidelines for Human-AI Interaction*** (18 guidelines with examples).
- **AI Engineering** (Chip Huyen): the chapters on user feedback and AI engineering architecture.
- **Co-Intelligence** (Ethan Mollick): a short, readable book on working with AI. Good for the leadership narrative.

## Final checkpoint: the expert panel

The coach plays three people in one session: a **data scientist**, an **ML engineer** and a **CEO**. I present the capstone and answer each in their own language. Passing means: clear problem framing, honest evaluation, credible risk mitigation, a realistic cost-and-scale plan, and a clear decision.
