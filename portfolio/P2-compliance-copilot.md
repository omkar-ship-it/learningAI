# P2 · DPDP compliance copilot

**Weeks 13–16 · LLM + RAG · Public documents**

## The problem

Indian founders and product managers keep asking practical questions about the **Digital Personal Data Protection Act, 2023** and its rules: "Can I store users' contacts?", "What consent do I need for location data?", "What must I do if there's a breach?". Lawyers are expensive and general chatbots invent sections of the law. **Can an assistant answer accurately, cite the exact clause, and say "I don't know" when the law is silent?**

I need this myself for FamCircle (location data, families, children).

## Data

The official text of the DPDP Act, 2023, the DPDP Rules, and selected official FAQs or explanatory notes. Public, authoritative, and small enough to check by hand.

## What I'll learn by doing it

- **RAG end to end:** chunking a legal text (by section, not by character count), embeddings, retrieval and answering with citations.
- Telling apart **retrieval failures** (wrong clause found) and **generation failures** (right clause, wrong answer).
- **Hallucination control:** unanswerable questions, refusals, citation checking.
- **High-stakes UX:** disclaimers, "talk to a lawyer" escalation, showing sources by default.
- **Prompt-injection** resistance, since users can paste anything.

## Plan

1. **Brief and PRD:** users (founders, PMs), the questions that matter, and what "safe to rely on" means.
2. **Question set:** 60 real questions in three groups: clearly answerable (with the correct clause), ambiguous, and not covered by the law.
3. **Build** (coach): the RAG pipeline with citations; a simple chat demo.
4. **Evaluate:** retrieval hit rate, answer correctness (graded against the clause), citation accuracy, refusal rate on unanswerables, judged by me and checked by an LLM judge.
5. **Error analysis:** 50 failures, classified; fix the top two causes; re-run.
6. **Risk and scale:** legal-advice risk, injection, cost per answer, keeping it current when the rules change.
7. **Case study:** "How we made an AI that knows when to say 'I don't know'".

## Done means

At least 90% citation accuracy on answerable questions, and a declared and measured refusal rate on unanswerable ones. Every number comes from the test set, not a demo.
