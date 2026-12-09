# P1 · Churn: who to save, and at what cost

**Weeks 5–8 · Classic ML · Public data**

## The problem

A subscription business loses customers every month. A retention offer (a discount, a call) costs money and annoys people who were never going to leave. **Which customers should get an offer this month to maximise retained revenue minus offer costs?**

This is the same decision a LoyalGenie merchant faces with lapsing loyalty members, so the case study is told in both settings.

## Data

The public **Telco Customer Churn** dataset (about 7,000 customers: demographics, services, contract and billing, and whether they churned). It's widely used, which is a feature: experts know its traps.

## What I'll learn by doing it

- Turning a business goal into a prediction target, and spotting **target leakage** (fields only known after churn).
- Why **accuracy is misleading** when most customers stay.
- Choosing a **threshold from costs**: the value of a saved customer vs. the cost of an offer.
- **Fairness slices**: does the model work worse for senior citizens or particular contract types? Would that be acceptable?
- Designing the **A/B test** that would prove the policy works in reality.
- Stretch: **uplift modelling**, which targets people who are *persuadable*, not just likely to churn.

## Plan

1. **Brief:** users, decision, costs of false positives and negatives, success metrics.
2. **Data reality check:** what each column means; leakage hunt.
3. **Baselines:** "offer everyone", "offer no one", a simple rule (e.g. month-to-month contract plus high bill).
4. **Models:** logistic regression and gradient boosting (coach builds; I review the walk-through).
5. **Evaluation:** precision/recall at different thresholds, cost-weighted results, calibration, segment slices.
6. **Policy:** who gets an offer and why; expected net revenue vs. baselines.
7. **Risks and scale:** fairness, drift (pricing changes), monthly batch scoring, monitoring.
8. **Case study:** for a CEO; plus "what a data scientist would challenge".

## Done means

The model beats the best simple rule on **net revenue**, not accuracy. The threshold is justified in money, the fairness findings are stated honestly, and the A/B test design is ready to run.
