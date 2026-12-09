# Evaluation plan: [system]

## What "good" means
The criteria, in observable terms (a rubric for open-ended output). Include an example of good, average and bad.

## Test sets
| Set | Size | Source | What it checks |
|---|---|---|---|
| Typical cases | | | |
| Edge and hard cases | | | |
| Unanswerable / out-of-scope | | | |
| Adversarial (injection, misuse) | | | |
| Segment slices (fairness) | | | |

Who wrote it, and how do we keep it **separate** from what we tune on?

## Baselines
Do nothing · simple rule · current system · alternative model or prompt.

## Metrics and scoring
- Automatic metrics:
- Human ratings (who, how many, agreement measure):
- LLM judge (prompt, validated against humans? agreement score):

## Error analysis
Read at least 50 failures. Group them by cause. Fix the top causes first.

## Decision rule
Ship if … / fix if … / stop if …

## In production
Online metrics, sampling for human review, alerts, and the re-evaluation trigger (new model, prompt change, drift).
