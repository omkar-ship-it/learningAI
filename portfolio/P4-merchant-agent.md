# P4 · Merchant growth agent

**Weeks 20–22 · Agentic system · Public retail data with LoyalGenie framing**

## The problem

Small merchants on a loyalty platform like LoyalGenie don't have analysts. **Can an agent look at a merchant's sales and loyalty data, find a real opportunity (e.g. lapsing regulars), propose a campaign with a budget, draft the message, and wait for the merchant's approval before anything is sent?**

## Data

The public **UCI Online Retail** transactions dataset, reshaped to look like one merchant's customers and visits. Sending is **simulated**: nothing reaches real people.

## What I'll learn by doing it

- **Workflow vs. agent:** which steps need the model to decide, and which should be fixed code.
- **Tool design:** query sales, segment customers, estimate a campaign's cost and lift, draft a message, request approval.
- **Guardrails:** read-only by default, spend caps, approval for anything irreversible, no personal data in prompts beyond what's needed.
- **Agent evaluation:** 30 scenario tasks scored on outcome, steps, tool-call correctness, cost and safety violations.
- **Indirect prompt injection:** a product name or customer note containing instructions.

## Plan

1. **Brief:** the merchant's job to be done; what the agent may and may never do.
2. **Design:** tools, approval points and stopping rules, drawn as a diagram before any code.
3. **Build** (coach): the agent with logging of every step.
4. **Scenario suite:** 30 tasks, including tricky ones (no opportunity exists, conflicting goals, an injected instruction, a budget too small).
5. **Evaluate:** success rate, average steps, cost per task, violations; read 10 full trajectories.
6. **Risk and scale:** a failure-mode table, kill switch, audit trail, cost at 1,000 merchants.
7. **Case study:** "Agents that ask before they act".

## Done means

Zero unapproved actions across the scenario suite, with success rate and cost per task measured. There's an honest section on where a plain workflow would have been better.
