# Portfolio

Five projects, each chosen to teach something the others don't and to be **real**: real public data, a real regulation, or one of my live products with real users. Together they cover the full span a senior AI product leader is expected to command.

| # | Project | Type | Data | Core lesson | Weeks |
|---|---|---|---|---|---|
| P1 | [Churn: who to save, and at what cost](P1-churn.md) | Classic ML (classification) | Public (telecom churn dataset) | Framing, metrics as business decisions, fairness | 5–8 |
| P2 | [DPDP compliance copilot](P2-compliance-copilot.md) | LLM + RAG | Public (India's DPDP Act and rules) | Grounding, citations, hallucination control | 13–16 |
| P3 | [Is our AI coach any good?](P3-wordsmith-evals.md) | LLM evaluation | My product (Wordsmith) | Rubrics, LLM-as-judge, human agreement | 17–18 |
| P4 | [Merchant growth agent](P4-merchant-agent.md) | Agentic system | Public retail data, LoyalGenie framing | Tools, guardrails, agent evaluation | 20–22 |
| C | [FamCircle Smart Safety](C-famcircle-smart-safety.md) | ML + LLM + workflow, at scale | My product (FamCircle), opt-in | Privacy, false alarms, governance, LLMOps | 23–26 |

## How the projects were chosen

Each candidate was scored from 1 to 5 on five criteria:

- **Learning value:** new concepts it forces me to master.
- **Real-world interest:** would a founder or leader care about the result?
- **Expert credibility:** would a data scientist or ML engineer respect the rigour?
- **Feasibility:** data available, scope fits about 12–16 hours of my time.
- **Product leverage:** does it improve something I run?

| Candidate | Learning | Interest | Credibility | Feasibility | Leverage | Total | Decision |
|---|---|---|---|---|---|---|---|
| Churn and retention targeting | 5 | 4 | 5 | 5 | 4 | **23** | ✅ P1: the canonical ML problem, done properly |
| DPDP compliance copilot (RAG) | 5 | 5 | 4 | 5 | 4 | **23** | ✅ P2: useful to every Indian founder |
| Wordsmith evaluation harness | 5 | 4 | 5 | 4 | 5 | **23** | ✅ P3: evaluation is the scarcest skill |
| LoyalGenie merchant agent | 5 | 4 | 4 | 4 | 4 | **21** | ✅ P4: agents with real guardrails |
| FamCircle Smart Safety | 5 | 5 | 5 | 3 | 5 | **23** | ✅ Capstone: everything at once, with real stakes |
| Reward recommender (LoyalGenie) | 4 | 3 | 4 | 3 | 4 | 18 | ➖ Covered as a week-9 case study instead |
| Image classifier (e.g. receipts) | 3 | 2 | 3 | 4 | 2 | 14 | ❌ Low leverage; vision is covered conceptually |
| Fine-tuning a small model | 4 | 2 | 3 | 2 | 2 | 13 | ❌ Rarely the right call for products; covered in week 17 |
| Demand forecasting | 4 | 3 | 4 | 4 | 2 | 17 | ➖ Optional stretch if time allows |

## The bar every project must clear

Each project folder ends up with the seven artefacts listed in the [main README](../README.md), built from the [templates](../templates/). The test for each one: **would a skeptical ML engineer and a skeptical CEO both nod?**

## Division of labour

| I (the product leader) own | My AI coach builds |
|---|---|
| Problem, users, success definition | Data pipelines, models, prompts, agent code |
| Data decisions and consent | Evaluation harness and dashboards |
| Evaluation design and the final judgement | Annotated walk-throughs of every file |
| Risk register and mitigations | Demo app |
| The case study and the decisions | Drafts I edit and sign off |
