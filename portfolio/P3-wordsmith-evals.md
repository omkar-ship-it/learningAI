# P3 · Is our AI coach any good?

**Weeks 17–18 · LLM evaluation · My product (Wordsmith)**

## The problem

Wordsmith gives writing feedback to early-career professionals. It *feels* good in demos, but nobody has measured it. **Is the feedback correct, specific, encouraging and actually useful, and does a cheaper model or a new prompt make it better or worse?**

Every company shipping LLM features faces this question, and most answer it with vibes.

## Data

About 100 learner texts. I'll use synthetic samples written to cover the real range (no real user data unless learners consent), plus Wordsmith's feedback on each from the current prompt and model.

## What I'll learn by doing it

- **Rubric design** for open-ended output: what "good feedback" means, in 4–5 observable criteria.
- **Human labelling:** I rate 50 examples myself, and a second rater does 20, to measure agreement.
- **LLM-as-a-judge:** building one, then **calibrating it against human ratings** before trusting it.
- **Pairwise comparison** between prompt or model versions; spotting judge biases (length, position, self-preference).
- Turning evaluation into **product decisions**: ship, don't ship, or fix.

## Plan

1. **Rubric:** draft criteria with examples of good, average and bad feedback.
2. **Dataset:** 100 texts across levels and writing types.
3. **Human scores:** I rate 50; a second person rates 20 for agreement.
4. **Judge** (coach builds): rubric-based LLM judge; measure agreement with my ratings and iterate until it's trustworthy.
5. **Experiments:** current prompt vs. an improved prompt vs. a cheaper model, all scored by the calibrated judge.
6. **Findings:** where the coach fails (e.g. vague praise, wrong grammar claims), and what to change.
7. **Case study:** "From vibes to evidence: evaluating an AI writing coach".

## Done means

The judge agrees with human ratings at a stated, acceptable level. There's a clear recommendation backed by numbers, and the eval suite is reusable so every future prompt change is tested before release.
