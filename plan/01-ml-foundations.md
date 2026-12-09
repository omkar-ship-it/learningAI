# Phase 1 · Machine learning foundations (weeks 2–7)

**Goal:** frame business problems as ML problems (or reject them), understand how models learn and fail, and judge model quality with the right metrics. This is the foundation everything else stands on, LLMs included.

**Portfolio:** P1 (churn) starts in week 5. See [portfolio/P1-churn.md](../portfolio/P1-churn.md).

| Week | Concepts | Code walk-through | Apply / checkpoint |
|---|---|---|---|
| **2 · Framing** | What a prediction is; the decision it feeds; target, features and labels; supervised vs. unsupervised vs. reinforcement learning; classification vs. regression; "should this be ML at all?" | A notebook that predicts house prices with one line of scikit-learn. Find the data, the target, the model, the prediction. | Fill the [problem brief template](../templates/problem-brief.md) for one idea from my products. |
| **3 · Data** | Data is the product: sources, labelling, quality, missing values, leakage, train/validation/test splits, why the test set is sacred; data rights and consent | Clean a messy dataset; see what `dropna`, `fillna` and `train_test_split` do. Spot a leakage bug the coach planted. | Write a "data reality check" for the week-2 idea: what data exists, who owns it, what's missing. |
| **4 · Models** | Baselines first; linear models, decision trees and gradient boosting (the workhorse of tabular ML); overfitting vs. underfitting; bias–variance as "memorising vs. generalising"; feature importance | Train three models on the same data and compare them. Read where hyper-parameters are set. | Teach-back: why a simple baseline often wins in production. |
| **5 · Metrics** | Accuracy and why it lies; precision, recall and F1; confusion matrix; ROC/AUC; thresholds as **business decisions**; calibration; regression errors (MAE, RMSE); offline vs. online metrics | Move a threshold and watch precision and recall trade off. Make a cost-weighted confusion matrix. | **P1 starts.** Define success: model metric ↔ business metric ↔ guardrail metric. |
| **6 · Bias and fairness** | Where bias comes from (data, labels, proxies, feedback loops); fairness definitions and why they conflict; disparate impact; explainability (SHAP intuition); documentation (datasheets, model cards) | Slice model performance by segment; find the group the model fails. | P1: fairness slice analysis and first risk register entries. |
| **7 · Unsupervised and experiments** | Clustering and segmentation; anomaly detection; A/B tests, statistical significance and sample size; correlation vs. causation | Cluster customers; read an A/B test analysis and find the flaw. | P1: decide the retention policy (who gets an offer) and design its A/B test. |

## Resources

- **Google Machine Learning Crash Course** (developers.google.com/machine-learning/crash-course): the main spine for weeks 2–5. Skip the coding exercises; read the concepts and play with the visualisations.
- **StatQuest with Josh Starmer** (YouTube): the videos on decision trees, gradient boosting, the confusion matrix, ROC and AUC, and the bias–variance trade-off.
- **Rules of Machine Learning** (Martin Zinkevich, Google): the first 20 rules, from a product angle.
- **People + AI Guidebook**, chapters *User Needs + Defining Success* and *Data Collection + Evaluation*.
- *Datasheets for Datasets* (Gebru et al.) and *Model Cards for Model Reporting* (Mitchell et al.): read the abstract and the example tables.
- Week 7: *Trustworthy Online Controlled Experiments* (Kohavi et al.), chapter 1, or the free summaries online.

## End-of-phase checkpoint

An **expert drill**: the coach plays a data scientist proposing a churn model with "95% accuracy". I find the three problems (class imbalance, leakage risk, no business cost) and propose a better success definition.

## Talk to experts

- "What's the baseline, and how much better is the model than it?"
- "How was the test set built, and could information from the future have leaked in?"
- "Which segments does it perform worst on?"
- "What threshold are we using, and who chose it based on what costs?"
