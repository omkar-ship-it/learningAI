# Phase 2 · Deep learning and AI systems (weeks 8–10)

**Goal:** understand what neural networks and embeddings are (the bridge to LLMs), how recommender and vision systems work, and what it takes to run ML in production.

| Week | Concepts | Code walk-through | Apply / checkpoint |
|---|---|---|---|
| **8 · Neural networks** | Neurons and layers as "learned feature detectors"; training with gradient descent (rolling downhill); epochs, loss curves and overfitting again; why deep learning needs lots of data and compute; CNNs for images | Train a tiny image classifier; read a loss curve; see it overfit. | **P1 wraps up:** evaluation report and case study. |
| **9 · Embeddings and recommenders** | Embeddings: meaning as coordinates; similarity search; collaborative filtering; cold start; ranking metrics (precision@k, NDCG); recommender feedback loops and filter bubbles | Turn sentences into embeddings and find the nearest neighbours. Read a tiny recommender. | Teach-back: how a reward recommendation could work in LoyalGenie, and how it could go wrong. |
| **10 · ML in production (MLOps)** | Training vs. inference; batch vs. real-time; feature stores; data and concept drift; monitoring; retraining; shadow mode, canary and A/B rollouts; cost and latency budgets; build vs. buy | Read a simple model-serving API and a drift-monitoring report. | Write the P1 scale plan: how the churn model would run weekly for 100,000 customers. |

## Resources

- **3Blue1Brown, *Neural networks*** (YouTube): chapters 1–3 for intuition; chapters 5–6 (transformers, attention) are kept for phase 3.
- **Google ML Crash Course**: the *Neural networks* and *Embeddings* modules.
- **Designing Machine Learning Systems** (Chip Huyen, O'Reilly): chapters 1–2 (product framing) and 8–9 (data distribution shifts, monitoring). This is the best book for working with ML engineers.
- **People + AI Guidebook**, *Feedback + Control* and *Errors + Graceful Failure*.

## End-of-phase checkpoint

Explain to the coach, as if to a CFO, why the churn model's quality will decay over time, how we'd notice, and what it costs to keep it healthy.

## Talk to experts

- "Is this batch or real-time, and why?"
- "What's our drift signal, and what triggers retraining?"
- "What's the latency and cost per prediction, and what's the budget?"
- "Can we run it in shadow mode before it affects users?"
