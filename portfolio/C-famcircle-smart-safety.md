# Capstone · FamCircle Smart Safety

**Weeks 23–26 · ML + LLM + workflow, at scale · My product, opt-in**

## The problem

Families use FamCircle to know everyone got where they were going. Today it only knows about **saved places**. What parents actually worry about is the **unusual**: "Meera usually reaches school by 8:10 and it's 8:40", or "Dad's phone has been still at an unfamiliar place for an hour". **Can FamCircle notice what's unusual, tell the family calmly and accurately, and help them check in, without false alarms, creepiness or privacy harm?**

## Why it's the capstone

It needs everything at once:
- **ML:** learn each person's routine, and detect anomalies from it.
- **LLM:** a short, calm, accurate explanation, never alarming or invented.
- **Workflow / agent:** ask the person first ("All good?"), escalate to family only if there's no answer, never contact emergency services on its own.
- **Responsible AI:** consent, children's data, false-alarm costs and the DPDP Act.
- **Scale:** many families, continuous location data, cost and battery budgets, monitoring.

## Data

1. **Synthetic** location traces with realistic routines and planted anomalies, for building and evaluation.
2. Later, an **opt-in beta** with consenting families, aggregate metrics only.

## Plan

1. **Brief and consent design:** who opts in (including children's consent via parents), what's learned, retention limits, how to turn it off.
2. **Approach options:** fixed rules ("late by 30 minutes for a saved routine") vs. statistical routine models vs. ML anomaly detection. Start with the simplest that works.
3. **Build** (coach): the routine model, anomaly scoring, LLM message writer and check-in workflow.
4. **Evaluate:** precision and recall of alerts on synthetic data; false alarms per family per week (the metric that decides whether people keep it); message accuracy and tone judged against a rubric.
5. **Red-team:** misuse (controlling partners, stalking), manipulation, children's safety, wrong-alarm scenarios.
6. **Scale and operations:** on-device vs. server, cost per family per month, monitoring, kill switch, staged rollout.
7. **Governance:** model card, risk register, data protection impact assessment, launch go/no-go memo.
8. **Case study and talk:** the 10-minute story for the final expert-panel drill.

## Done means

A false-alarm rate a family would tolerate, stated and measured. Consent and misuse protections designed in, not bolted on. A launch decision I can defend to a data scientist, an ML engineer and a CEO in the same room.
