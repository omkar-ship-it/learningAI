# Phase 3 · Large language models (weeks 11–18)

**Goal:** understand how LLMs work and fail, choose between prompting, retrieval (RAG) and fine-tuning, and above all **evaluate** LLM features rigorously. Evaluation is the skill that separates AI product leaders from AI enthusiasts.

**Portfolio:** P2 (compliance copilot, RAG) in weeks 13–16, then P3 (evaluating an AI writing coach) in weeks 17–18.

| Week | Concepts | Code walk-through | Apply / checkpoint |
|---|---|---|---|
| **11 · How LLMs work** | Tokens; next-token prediction; pre-training → instruction tuning → RLHF; transformers and attention (intuition); context windows; temperature and sampling; why LLMs are probabilistic | Call an LLM API; change temperature; count tokens and cost. | Teach-back: why the same prompt gives different answers, and when that's a feature. |
| **12 · Prompting and model choice** | System prompts; few-shot examples; structured output (JSON); chain-of-thought and reasoning models; model families and sizes; open vs. closed models; cost/latency/quality trade-offs | Read a prompt template file; compare two models on 10 inputs. | Write an AI PRD ([template](../templates/ai-prd.md)) for P2. |
| **13 · Retrieval-augmented generation (RAG)** | Why LLMs need your data; chunking; embeddings and vector search (from week 9); retrieval quality vs. answer quality; citations; RAG vs. long context vs. fine-tuning | Read a minimal RAG pipeline: load → chunk → embed → search → answer with sources. | **P2 starts:** corpus, users and the questions they really ask. |
| **14 · Hallucinations** | Why models make things up; types (fabricated facts, wrong citations, unfaithful summaries); grounding; refusals and "I don't know"; confidence signals; UX patterns that keep humans in control | Plant questions with no answer in the corpus; measure how often the model invents one. | P2: hallucination test set and target rate. |
| **15 · Evaluating LLM apps** | Golden datasets; reference-based vs. reference-free metrics; LLM-as-a-judge and its biases; human evaluation and inter-rater agreement; error analysis (read 100 outputs!); regression testing for prompts | Read an eval harness: test cases → run → score → report. | P2: full evaluation report and an error analysis of 50 failures. |
| **16 · Security, privacy, cost** | Prompt injection and data exfiltration; PII handling; jailbreaks; the OWASP Top 10 for LLM apps; caching; routing between cheap and strong models; latency | Run three prompt-injection attacks against P2; read the mitigations. | **P2 wraps up:** risk register, scale plan, case study. |
| **17 · Fine-tuning and generation quality** | When fine-tuning actually helps (style, format, narrow tasks) vs. when it doesn't (knowledge); distillation; rubric design for open-ended output | Read a fine-tuning data file and job config (no training needed). | **P3 starts:** define "good feedback" for Wordsmith with a rubric. |
| **18 · Evaluation in practice** | Calibrating an LLM judge against human ratings; pairwise comparisons; A/B tests for AI features; online metrics (acceptance, edits, retention) | Read the P3 judge and its agreement report. | **P3 wraps up:** judge–human agreement, findings, recommendations. |

## Resources

- **Andrej Karpathy, *Deep Dive into LLMs like ChatGPT*** (YouTube, about 3.5 hours): the best single explanation of how LLMs are built. Split across weeks 11–12.
- **3Blue1Brown, *Neural networks* chapters 5–6** (transformers and attention, visually).
- **Jay Alammar, *The Illustrated Transformer*** (blog): optional depth.
- **Anthropic prompt engineering guide** and the OpenAI prompt engineering guide (the vendors' docs).
- **AI Engineering** (Chip Huyen, O'Reilly, 2025): chapters on evaluation methodology, prompt engineering, RAG and agents. The core book for phases 3–4.
- **Hamel Husain, *Your AI Product Needs Evals*** (blog) and his posts on LLM-as-a-judge.
- **Eugene Yan, *Patterns for Building LLM-based Systems & Products*** (blog).
- **OWASP Top 10 for Large Language Model Applications**.
- DeepLearning.AI short courses (free): *ChatGPT Prompt Engineering for Developers* and a RAG or evaluation course. Watch for concepts and skip the coding.

## End-of-phase checkpoint

**Expert drill:** the coach plays an AI engineer who says "the RAG bot is ready, it answered all 20 of my test questions well". I ask the questions that expose whether it's really ready: test-set size and source, hallucination rate on unanswerable questions, retrieval vs. generation failures, injection, cost per answer, and what happens on bad days.

## Talk to experts

- "What's in the eval set, who wrote it, and how many cases?"
- "When it fails, is it retrieval or generation?"
- "How often does it answer when it should say 'I don't know'?"
- "Did we validate the LLM judge against humans?"
- "What's the cost and latency at the 95th percentile, not the average?"
