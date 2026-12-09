# Learning AI: from ML to agentic systems, as a product leader

A six-month, hands-on path through **machine learning, modern AI, large language models (LLMs) and agentic systems**, built for a product manager and founder who wants to:

- **frame problems** well and know when AI is (and isn't) the right tool,
- **work as a peer** with data scientists, ML/AI engineers and business leaders,
- **evaluate** AI systems with rigour, not vibes,
- **ship AI at scale**, and manage its risks: bias, privacy, hallucinations, security and cost.

**Live tracker:** [learning-ai-weld.vercel.app](https://learning-ai-weld.vercel.app): progress, learnings, project artefacts and every reading in one place (source in [web/](web/)).

I don't write code. I learn to **read** it ("what is what, and what does it do"), direct it, and judge it. My AI coach writes the code with me; I own the problem, the evaluation and the decisions.

## The path

| Phase | Weeks | Focus | Portfolio project |
|---|---|---|---|
| 0 · Orientation | 1 | The AI landscape, how to read code, how this repo works | |
| 1 · Machine learning foundations | 2–7 | Problem framing, data, models, metrics, bias | **P1** Churn: who to save, and at what cost |
| 2 · Deep learning and AI systems | 8–10 | Neural nets, embeddings, recommenders, MLOps | (P1 wraps up) |
| 3 · Large language models | 11–18 | How LLMs work, prompting, RAG, evaluation, hallucinations | **P2** Compliance copilot (RAG) · **P3** "Is our AI coach any good?" (eval) |
| 4 · Agentic systems | 19–22 | Tools, planning, memory, guardrails, agent evaluation | **P4** Merchant growth agent |
| 5 · Scale, responsibility and capstone | 23–26 | LLMOps, monitoring, governance, red-teaming | **Capstone** FamCircle Smart Safety |

Responsible AI isn't a separate module. Bias, privacy, hallucination and security are studied inside every phase, where they actually show up.

Details: [plan/](plan/) · Projects: [portfolio/](portfolio/) · How the coaching works: [coach/HOW-WE-WORK.md](coach/HOW-WE-WORK.md) · Progress: [progress/TRACKER.md](progress/TRACKER.md)

## What each portfolio project proves

Every project ships the same set of artefacts, the ones a strong AI product leader produces:

1. **Problem brief**: the user, the decision, the cost of being wrong, and why AI (or why not).
2. **Approach options**: rules vs. classic ML vs. LLM vs. agent, with the trade-offs.
3. **Working demo**: code written with my AI coach and annotated so a reader can follow it.
4. **Evaluation report**: metrics, test sets, baselines, error analysis, what "good enough" means.
5. **Risk register**: bias, privacy, hallucination, security and misuse, with mitigations.
6. **Scale plan**: cost, latency, monitoring, rollout and when to retrain or re-evaluate.
7. **Case study**: a two-page write-up for a non-technical leader, plus questions an expert would ask.

## Repo map

```
plan/        the six phases, week by week: concepts, resources, code reading, checkpoints
portfolio/   project selection rationale and a brief for each project
coach/       how the weekly coaching, code-reading and teach-back sessions work
templates/   problem brief, AI PRD, evaluation plan, risk register, model card, case study
progress/    tracker and weekly learning journal
glossary.md  the vocabulary to speak fluently with experts, built up as I learn
web/         the tracker web app (Next.js on Vercel, Neon database, Vercel Blob for files)
```
