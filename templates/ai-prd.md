# AI PRD: [feature]

## Problem and users
Link to the problem brief. Who it's for, the job to be done, and what happens today.

## Experience
- The happy path, step by step.
- **When the AI is unsure or wrong:** what the user sees, how they correct it, how they escape.
- Where a **human stays in control** (reviews, approvals, undo).
- How we set **expectations** (what it can and can't do).

## System design (plain language)
- Approach: rules / model / LLM (which, and why) / RAG / agent.
- Inputs, data sources and what is **never** sent to a model.
- Outputs and their format.

## Quality bar
| Dimension | Metric | Test set | Target | Must-not-cross |
|---|---|---|---|---|
| Correctness | | | | |
| Safety | | | | |
| Latency (p95) | | | | |
| Cost per use | | | | |

## Rollout
Internal → beta cohort → percentage rollout, each with a go/no-go metric. Kill switch owner.

## Open questions for experts
