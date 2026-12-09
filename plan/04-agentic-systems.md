# Phase 4 · Agentic systems (weeks 19–22)

**Goal:** understand what makes a system "agentic", when an agent is worth its complexity (often it isn't), how to design guardrails and human oversight, and how to evaluate behaviour across many steps.

**Portfolio:** P4 (merchant growth agent), weeks 20–22. See [portfolio/P4-merchant-agent.md](../portfolio/P4-merchant-agent.md).

| Week | Concepts | Code walk-through | Apply / checkpoint |
|---|---|---|---|
| **19 · From LLM call to agent** | The spectrum: single call → chain/workflow → router → agent loop (think → act → observe); tool use and function calling; when workflows beat agents; the Model Context Protocol (MCP) | Read a 60-line agent loop: where the tools are defined, where the model decides, where the loop stops. | Teach-back: three product problems, and for each one, does it need an agent, a workflow or a single call? |
| **20 · Planning, memory, multi-agent** | Planning and re-planning; short-term vs. long-term memory; retrieval as memory; multi-agent patterns (orchestrator–worker, critic, debate) and their cost; computer-use and browser agents | Read an orchestrator–worker example; trace one task step by step. | **P4 starts:** the agent's job, tools, boundaries and "definition of done". |
| **21 · Guardrails and safety** | Permissions and least privilege; human-in-the-loop approvals; irreversible actions; prompt injection through tools and web pages; budgets and kill switches; audit logs; accountability | Read the guardrail layer: an approval step, an allow-list, a spend cap. | P4: risk register focused on **actions**, not words. |
| **22 · Evaluating agents** | Outcome vs. trajectory evaluation; task success rate; step efficiency; tool-call correctness; cost per task; simulation and sandboxes; red-teaming agents | Read the P4 eval: 30 scenario tasks, scored on outcome, steps and safety. | **P4 wraps up:** evaluation report, scale plan, case study. |

## Resources

- **Anthropic, *Building Effective Agents*** (December 2024): the clearest guide to workflows vs. agents and when to use each. Read it twice.
- **Lilian Weng, *LLM Powered Autonomous Agents*** (blog): planning, memory and tool use.
- **AI Engineering** (Chip Huyen): the agents chapter.
- **Model Context Protocol** documentation (modelcontextprotocol.io): the overview only.
- **OWASP Top 10 for LLM Applications**, revisited for "excessive agency" and indirect prompt injection.
- DeepLearning.AI short courses on agents and evaluating agents (concepts only).

## End-of-phase checkpoint

**Expert drill:** a business leader wants "an autonomous agent that runs our marketing". I reshape the request into a scoped, safe, measurable agent (or a simpler workflow), and say what it should never be allowed to do.

## Talk to experts

- "Why an agent and not a fixed workflow?"
- "Which actions are irreversible, and who approves them?"
- "What's the success rate on our scenario suite, and the cost per completed task?"
- "What happens if a tool returns malicious instructions?"
- "How do we replay and audit what it did?"
