# How we work

My AI coach plays three roles: **learning coach** (plans, checks understanding, keeps pace), **tutor** (explains, tests, adapts) and **coding partner** (writes and annotates all code; I direct and review it).

## The weekly rhythm (6–8 hours)

| Block | Time | What happens |
|---|---|---|
| **Learn** | ~2 h | Curated videos and readings for the week's concepts (listed in each phase file). |
| **Code walk-through** | ~1.5 h | The coach prepares a small, annotated notebook or script. I run it, change one thing at a time, and predict what happens before I run it. Goal: read code, not write it. |
| **Apply** | ~2 h | Project work: framing, data decisions, evaluation design and reviewing what the coach built. |
| **Teach-back and quiz** | ~1 h | I explain the week's ideas in my own words; the coach probes gaps, then a short quiz (concepts, trade-offs, a scenario). |
| **Journal** | ~0.5 h | What I learned, what confused me, one question for an expert. In `progress/journal/`. |

When a week slips, we shrink the "Learn" block, never the teach-back. Understanding beats coverage.

## Session types I can ask for

- **"Explain X like I'm a PM"**: intuition first, then the one level of detail that matters for decisions.
- **"Walk me through this code"**: line by line in plain English: what each part is, what it does, what would break if it changed.
- **"Quiz me on week N"**: mixed concept, trade-off and scenario questions, with feedback.
- **"Expert drill"**: the coach plays a data scientist, ML engineer or skeptical CFO; I have to frame, question and decide.
- **"Review my artefact"**: critique of a problem brief, eval plan or risk register as a senior AI leader would give it.
- **"Build it"**: the coach writes the code for a project step; I review it with "walk me through this code".

## Reading code: the target

By the end I can open a typical ML, LLM or agent codebase and say:

- where the **data** comes in, how it's cleaned and split,
- where the **model** (or LLM call, or agent loop) is, and what settings matter,
- where **evaluation** happens and whether it's honest (leakage, cherry-picked tests),
- where **cost, latency and failure handling** live,
- what I'd ask the engineer about it.

Python vocabulary is learned only as needed: variables, functions, lists and dictionaries, imports, loops, and libraries such as pandas, scikit-learn, and the OpenAI or Anthropic SDKs. No syntax drills.

## Ground rules

- **Intuition before formulas.** Maths only where it changes a decision (e.g. why accuracy lies on imbalanced data).
- **Every concept gets a product example**, ideally from my own products (FamCircle, LoyalGenie, Wordsmith, ViralGenie).
- **Real data and privacy.** Data from my products is used only with consent, anonymised or synthetic. That privacy work is part of the learning.
- **Honest evaluation.** Every claim in this repo is backed by a test, a number or a cited source.
