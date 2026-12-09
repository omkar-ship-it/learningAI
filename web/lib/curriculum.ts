/**
 * The learning path, as data. Mirrors the markdown in /plan and /portfolio at the
 * repo root (those stay the readable source); this file is what the app renders.
 * Progress, notes and uploads live in the database, never here.
 */

export type ResourceKind = "video" | "course" | "article" | "book" | "paper" | "docs" | "tool" | "dataset";
export type Resource = { title: string; url: string; kind: ResourceKind; note?: string; minutes?: number };

export type Week = {
  n: number;
  phase: number;
  title: string;
  concepts: string[];
  code: string;
  apply: string;
  project?: string;
  resources: Resource[];
};

export type Phase = { n: number; title: string; weeks: [number, number]; goal: string; checkpoint: string; askExperts: string[]; color: string };

export type Project = {
  id: string;
  code: string;
  title: string;
  kind: string;
  data: string;
  weeks: [number, number];
  problem: string;
  lessons: string[];
  done: string;
  resources: Resource[];
};

/** Every project produces these. Uploads are filed against one of them. */
export const ARTEFACTS = [
  { id: "brief", label: "Problem brief" },
  { id: "options", label: "Approach options" },
  { id: "demo", label: "Working demo" },
  { id: "eval", label: "Evaluation report" },
  { id: "risk", label: "Risk register" },
  { id: "scale", label: "Scale plan" },
  { id: "case", label: "Case study" },
] as const;
export type ArtefactKind = (typeof ARTEFACTS)[number]["id"];

const R = {
  aiForEveryone: { title: "AI for Everyone (Andrew Ng)", url: "https://www.coursera.org/learn/ai-for-everyone", kind: "course", note: "The non-technical overview; 1.5× speed" },
  karpathyIntro: { title: "Intro to Large Language Models (Karpathy)", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g", kind: "video", minutes: 60 },
  karpathyDeep: { title: "Deep Dive into LLMs like ChatGPT (Karpathy)", url: "https://www.youtube.com/watch?v=7xTGNNLPyMI", kind: "video", minutes: 210, note: "Split across weeks 11–12" },
  pair: { title: "People + AI Guidebook (Google PAIR)", url: "https://pair.withgoogle.com/guidebook", kind: "docs" },
  colab: { title: "Google Colab", url: "https://colab.research.google.com", kind: "tool", note: "Run notebooks in the browser, nothing to install" },
  mlcc: { title: "Machine Learning Crash Course (Google)", url: "https://developers.google.com/machine-learning/crash-course", kind: "course", note: "Read concepts, play with visuals, skip the coding" },
  statquest: { title: "StatQuest with Josh Starmer", url: "https://www.youtube.com/@statquest", kind: "video", note: "Search the channel for the week's topic" },
  rulesOfMl: { title: "Rules of Machine Learning (Zinkevich)", url: "https://developers.google.com/machine-learning/guides/rules-of-ml", kind: "article", note: "First 20 rules" },
  datasheets: { title: "Datasheets for Datasets (Gebru et al.)", url: "https://arxiv.org/abs/1803.09010", kind: "paper" },
  modelCards: { title: "Model Cards for Model Reporting (Mitchell et al.)", url: "https://arxiv.org/abs/1810.03993", kind: "paper" },
  kohavi: { title: "Trustworthy Online Controlled Experiments (Kohavi et al.)", url: "https://experimentguide.com", kind: "book", note: "Chapter 1" },
  b3b1: { title: "Neural networks (3Blue1Brown)", url: "https://www.3blue1brown.com/topics/neural-networks", kind: "video" },
  b3b1first: { title: "But what is a neural network? (3Blue1Brown)", url: "https://www.youtube.com/watch?v=aircAruvnKk", kind: "video", minutes: 19 },
  dmls: { title: "Designing Machine Learning Systems (Chip Huyen)", url: "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/", kind: "book", note: "Ch. 1–2 and 8–9" },
  aiEng: { title: "AI Engineering (Chip Huyen)", url: "https://www.oreilly.com/library/view/ai-engineering/9781098166298/", kind: "book" },
  illustrated: { title: "The Illustrated Transformer (Jay Alammar)", url: "https://jalammar.github.io/illustrated-transformer/", kind: "article", note: "Optional depth" },
  anthropicPrompt: { title: "Prompt engineering guide (Anthropic)", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview", kind: "docs" },
  openaiPrompt: { title: "Prompt engineering guide (OpenAI)", url: "https://platform.openai.com/docs/guides/prompt-engineering", kind: "docs" },
  hamelEvals: { title: "Your AI Product Needs Evals (Hamel Husain)", url: "https://hamel.dev/blog/posts/evals/", kind: "article" },
  hamelJudge: { title: "Creating an LLM-as-a-Judge That Drives Business Results (Hamel Husain)", url: "https://hamel.dev/blog/posts/llm-judge/", kind: "article" },
  eugeneYan: { title: "Patterns for Building LLM-based Systems (Eugene Yan)", url: "https://eugeneyan.com/writing/llm-patterns/", kind: "article" },
  owasp: { title: "OWASP Top 10 for LLM Applications", url: "https://genai.owasp.org/llm-top-10/", kind: "docs" },
  dlai: { title: "DeepLearning.AI short courses", url: "https://www.deeplearning.ai/short-courses/", kind: "course", note: "Watch for concepts; skip the coding" },
  agents: { title: "Building Effective Agents (Anthropic)", url: "https://www.anthropic.com/engineering/building-effective-agents", kind: "article", note: "Read it twice" },
  weng: { title: "LLM Powered Autonomous Agents (Lilian Weng)", url: "https://lilianweng.github.io/posts/2023-06-23-agent/", kind: "article" },
  mcp: { title: "Model Context Protocol", url: "https://modelcontextprotocol.io", kind: "docs", note: "Overview only" },
  nist: { title: "NIST AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework", kind: "docs" },
  euAct: { title: "EU AI Act: high-level summary", url: "https://artificialintelligenceact.eu/high-level-summary/", kind: "docs" },
  dpdp: { title: "India's data protection framework (MeitY)", url: "https://www.meity.gov.in/data-protection-framework", kind: "docs" },
  dpdpPrs: { title: "DPDP Act, 2023 explained (PRS Legislative Research)", url: "https://prsindia.org/billtrack/digital-personal-data-protection-bill-2023", kind: "docs" },
  hax: { title: "Guidelines for Human-AI Interaction (Microsoft)", url: "https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/", kind: "docs" },
  kaggleLearn: { title: "Kaggle Learn", url: "https://www.kaggle.com/learn", kind: "course", note: "Short notebooks to read and run" },
  telco: { title: "Telco Customer Churn dataset", url: "https://www.kaggle.com/datasets/blastchar/telco-customer-churn", kind: "dataset" },
  retail: { title: "UCI Online Retail dataset", url: "https://archive.ics.uci.edu/dataset/352/online+retail", kind: "dataset" },
} satisfies Record<string, Resource>;

export const PHASES: Phase[] = [
  { n: 0, title: "Orientation", weeks: [1, 1], color: "#6b7280", goal: "A mental map of the field, a working setup, and the habit of reading code.", checkpoint: "Explain, without jargon, the difference between a rule, a trained model and an LLM, using one FamCircle example of each.", askExperts: ["Is this deterministic or probabilistic, and how do we test it?"] },
  { n: 1, title: "Machine learning foundations", weeks: [2, 7], color: "#2563eb", goal: "Frame business problems as ML problems (or reject them), understand how models learn and fail, and judge quality with the right metrics.", checkpoint: "Expert drill: a data scientist proposes a churn model with \"95% accuracy\". Find the three problems and propose a better success definition.", askExperts: ["What's the baseline, and how much better is the model?", "How was the test set built, and could the future have leaked in?", "Which segments does it perform worst on?", "What threshold are we using, and who chose it based on what costs?"] },
  { n: 2, title: "Deep learning and AI systems", weeks: [8, 10], color: "#7c3aed", goal: "Understand neural networks and embeddings (the bridge to LLMs), recommenders, and what it takes to run ML in production.", checkpoint: "Explain to a CFO why the churn model will decay, how we'd notice, and what it costs to keep healthy.", askExperts: ["Is this batch or real-time, and why?", "What's our drift signal, and what triggers retraining?", "What's the latency and cost per prediction?", "Can we run it in shadow mode first?"] },
  { n: 3, title: "Large language models", weeks: [11, 18], color: "#0d9488", goal: "Understand how LLMs work and fail, choose between prompting, RAG and fine-tuning, and evaluate LLM features rigorously.", checkpoint: "Expert drill: an engineer says the RAG bot is ready because it answered 20 test questions well. Expose whether it's really ready.", askExperts: ["What's in the eval set, who wrote it, how many cases?", "When it fails, is it retrieval or generation?", "How often does it answer when it should say \"I don't know\"?", "Did we validate the LLM judge against humans?", "What's the p95 cost and latency?"] },
  { n: 4, title: "Agentic systems", weeks: [19, 22], color: "#d97706", goal: "Know what makes a system agentic, when an agent is worth it, how to add guardrails and oversight, and how to evaluate multi-step behaviour.", checkpoint: "Expert drill: reshape \"an autonomous agent that runs our marketing\" into a scoped, safe, measurable system, and say what it must never do.", askExperts: ["Why an agent and not a fixed workflow?", "Which actions are irreversible, and who approves them?", "What's the success rate and cost per task?", "What if a tool returns malicious instructions?", "How do we replay and audit what it did?"] },
  { n: 5, title: "Scale, responsibility and capstone", weeks: [23, 26], color: "#db2777", goal: "Run AI dependably at scale, govern it responsibly, and pull everything together in a capstone with real users.", checkpoint: "Expert panel: present the capstone to a data scientist, an ML engineer and a CEO, and answer each in their language.", askExperts: ["How is the eval suite run on every change?", "What's monitored in production, and who gets paged?", "What's the incident and rollback plan?"] },
];

export const WEEKS: Week[] = [
  { n: 1, phase: 0, title: "The map and the tools", concepts: ["AI vs. ML vs. deep learning vs. generative AI vs. agents", "Rules vs. learning from data vs. foundation models", "The AI product lifecycle", "Who does what: data scientist, ML engineer, AI engineer, MLOps, AI PM"], code: "Set up Colab; open the first annotated notebook: load a CSV, look at it, make one chart. Spot imports, variables, a function call and a table.", apply: "Journal three AI features I used this month: rules, learned or foundation model? What data? What happens when wrong?", resources: [R.aiForEveryone, R.karpathyIntro, R.pair, R.colab] },
  { n: 2, phase: 1, title: "Framing", concepts: ["Prediction vs. the decision it feeds", "Target, features, labels", "Supervised, unsupervised, reinforcement learning", "Classification vs. regression", "Should this be ML at all?"], code: "A notebook that predicts house prices with one line of scikit-learn: find the data, the target, the model, the prediction.", apply: "Fill the problem brief template for one idea from my products.", resources: [R.mlcc, R.pair, R.rulesOfMl] },
  { n: 3, phase: 1, title: "Data", concepts: ["Data sources, labelling and quality", "Missing values", "Leakage", "Train / validation / test splits", "Data rights and consent"], code: "Clean a messy dataset; see what dropna, fillna and train_test_split do; find the planted leakage bug.", apply: "Data reality check for the week-2 idea: what exists, who owns it, what's missing.", resources: [R.mlcc, R.datasheets, R.kaggleLearn] },
  { n: 4, phase: 1, title: "Models", concepts: ["Baselines first", "Linear models, decision trees, gradient boosting", "Overfitting vs. underfitting", "Bias–variance as memorising vs. generalising", "Feature importance"], code: "Train three models on the same data and compare; read where hyper-parameters are set.", apply: "Teach-back: why a simple baseline often wins in production.", resources: [R.mlcc, R.statquest] },
  { n: 5, phase: 1, title: "Metrics", project: "p1", concepts: ["Why accuracy lies", "Precision, recall, F1, confusion matrix", "ROC and AUC", "Thresholds as business decisions", "Calibration", "Offline vs. online metrics"], code: "Move a threshold and watch precision and recall trade off; build a cost-weighted confusion matrix.", apply: "P1 starts: define model metric ↔ business metric ↔ guardrail metric.", resources: [R.mlcc, R.statquest, R.telco] },
  { n: 6, phase: 1, title: "Bias and fairness", project: "p1", concepts: ["Where bias comes from: data, labels, proxies, feedback loops", "Fairness definitions and why they conflict", "Disparate impact", "Explainability (SHAP intuition)", "Datasheets and model cards"], code: "Slice model performance by segment; find the group the model fails.", apply: "P1: fairness slice analysis and first risk-register entries.", resources: [R.modelCards, R.datasheets, R.pair] },
  { n: 7, phase: 1, title: "Unsupervised and experiments", project: "p1", concepts: ["Clustering and segmentation", "Anomaly detection", "A/B tests, significance, sample size", "Correlation vs. causation"], code: "Cluster customers; read an A/B test analysis and find the flaw.", apply: "P1: decide the retention policy and design its A/B test.", resources: [R.kohavi, R.statquest] },
  { n: 8, phase: 2, title: "Neural networks", project: "p1", concepts: ["Neurons and layers as learned feature detectors", "Gradient descent", "Loss curves and overfitting", "Why deep learning needs data and compute", "CNNs for images"], code: "Train a tiny image classifier; read a loss curve; watch it overfit.", apply: "P1 wraps up: evaluation report and case study.", resources: [R.b3b1first, R.b3b1, R.mlcc] },
  { n: 9, phase: 2, title: "Embeddings and recommenders", concepts: ["Embeddings: meaning as coordinates", "Similarity search", "Collaborative filtering and cold start", "Ranking metrics (precision@k, NDCG)", "Feedback loops and filter bubbles"], code: "Turn sentences into embeddings and find nearest neighbours; read a tiny recommender.", apply: "Teach-back: how a LoyalGenie reward recommender could work, and how it could go wrong.", resources: [R.mlcc, R.dmls] },
  { n: 10, phase: 2, title: "ML in production", concepts: ["Training vs. inference; batch vs. real-time", "Feature stores", "Data and concept drift", "Monitoring and retraining", "Shadow, canary and A/B rollouts", "Cost and latency budgets; build vs. buy"], code: "Read a simple model-serving API and a drift-monitoring report.", apply: "Write P1's scale plan: weekly scoring for 100,000 customers.", resources: [R.dmls, R.pair] },
  { n: 11, phase: 3, title: "How LLMs work", concepts: ["Tokens and next-token prediction", "Pre-training → instruction tuning → RLHF", "Transformers and attention (intuition)", "Context windows", "Temperature and sampling"], code: "Call an LLM API; change temperature; count tokens and cost.", apply: "Teach-back: why the same prompt gives different answers, and when that's a feature.", resources: [R.karpathyDeep, R.b3b1, R.illustrated] },
  { n: 12, phase: 3, title: "Prompting and model choice", concepts: ["System prompts and few-shot examples", "Structured output (JSON)", "Chain-of-thought and reasoning models", "Open vs. closed models", "Cost / latency / quality trade-offs"], code: "Read a prompt template file; compare two models on 10 inputs.", apply: "Write the AI PRD for P2.", resources: [R.anthropicPrompt, R.openaiPrompt, R.karpathyDeep, R.aiEng] },
  { n: 13, phase: 3, title: "Retrieval-augmented generation (RAG)", project: "p2", concepts: ["Why LLMs need your data", "Chunking", "Embeddings and vector search", "Retrieval vs. answer quality", "Citations", "RAG vs. long context vs. fine-tuning"], code: "Read a minimal RAG pipeline: load → chunk → embed → search → answer with sources.", apply: "P2 starts: corpus, users, and the questions they really ask.", resources: [R.eugeneYan, R.aiEng, R.dlai] },
  { n: 14, phase: 3, title: "Hallucinations", project: "p2", concepts: ["Why models make things up", "Fabricated facts, wrong citations, unfaithful summaries", "Grounding", "Refusals and \"I don't know\"", "UX that keeps humans in control"], code: "Plant unanswerable questions; measure how often the model invents an answer.", apply: "P2: hallucination test set and target rate.", resources: [R.aiEng, R.pair] },
  { n: 15, phase: 3, title: "Evaluating LLM apps", project: "p2", concepts: ["Golden datasets", "Reference-based vs. reference-free metrics", "LLM-as-a-judge and its biases", "Human evaluation and agreement", "Error analysis", "Regression tests for prompts"], code: "Read an eval harness: test cases → run → score → report.", apply: "P2: evaluation report and error analysis of 50 failures.", resources: [R.hamelEvals, R.hamelJudge, R.aiEng] },
  { n: 16, phase: 3, title: "Security, privacy, cost", project: "p2", concepts: ["Prompt injection and data exfiltration", "PII handling", "Jailbreaks", "OWASP Top 10 for LLM apps", "Caching and model routing", "Latency"], code: "Run three prompt-injection attacks against P2; read the mitigations.", apply: "P2 wraps up: risk register, scale plan, case study.", resources: [R.owasp, R.aiEng] },
  { n: 17, phase: 3, title: "Fine-tuning and generation quality", project: "p3", concepts: ["When fine-tuning helps (style, format, narrow tasks)", "When it doesn't (knowledge)", "Distillation", "Rubrics for open-ended output"], code: "Read a fine-tuning data file and job config (no training needed).", apply: "P3 starts: define \"good feedback\" for Wordsmith with a rubric.", resources: [R.aiEng, R.hamelJudge] },
  { n: 18, phase: 3, title: "Evaluation in practice", project: "p3", concepts: ["Calibrating an LLM judge against humans", "Pairwise comparisons", "A/B tests for AI features", "Online metrics: acceptance, edits, retention"], code: "Read the P3 judge and its agreement report.", apply: "P3 wraps up: judge–human agreement, findings, recommendations.", resources: [R.hamelJudge, R.hamelEvals, R.kohavi] },
  { n: 19, phase: 4, title: "From LLM call to agent", concepts: ["Single call → workflow → router → agent loop", "Tool use and function calling", "When workflows beat agents", "Model Context Protocol (MCP)"], code: "Read a 60-line agent loop: tools, the model's decision, the stop condition.", apply: "Teach-back: three problems — agent, workflow or single call?", resources: [R.agents, R.weng, R.mcp] },
  { n: 20, phase: 4, title: "Planning, memory, multi-agent", project: "p4", concepts: ["Planning and re-planning", "Short- vs. long-term memory", "Orchestrator–worker, critic, debate", "Computer-use and browser agents"], code: "Read an orchestrator–worker example; trace one task step by step.", apply: "P4 starts: the agent's job, tools, boundaries and definition of done.", resources: [R.weng, R.agents, R.aiEng] },
  { n: 21, phase: 4, title: "Guardrails and safety", project: "p4", concepts: ["Permissions and least privilege", "Human-in-the-loop approvals", "Irreversible actions", "Indirect prompt injection", "Budgets, kill switches, audit logs"], code: "Read the guardrail layer: approval step, allow-list, spend cap.", apply: "P4: risk register focused on actions, not words.", resources: [R.owasp, R.agents] },
  { n: 22, phase: 4, title: "Evaluating agents", project: "p4", concepts: ["Outcome vs. trajectory evaluation", "Task success rate and step efficiency", "Tool-call correctness", "Cost per task", "Sandboxes and red-teaming"], code: "Read the P4 eval: 30 scenarios scored on outcome, steps and safety.", apply: "P4 wraps up: evaluation report, scale plan, case study.", resources: [R.aiEng, R.dlai] },
  { n: 23, phase: 5, title: "Governance and regulation", project: "capstone", concepts: ["Risk tiers and the EU AI Act", "India's DPDP Act, 2023", "NIST AI RMF", "Consent, purpose limitation, minimisation", "Model and system cards", "Incident response"], code: "Read a model card and a system card from a major lab; find what's missing.", apply: "Capstone starts: problem brief, consent and privacy design.", resources: [R.nist, R.euAct, R.dpdp, R.dpdpPrs, R.modelCards] },
  { n: 24, phase: 5, title: "LLMOps and observability", project: "capstone", concepts: ["Tracing", "Prompt and model versioning", "Evals in CI", "Online monitoring: quality, drift, cost, latency", "Fallbacks"], code: "Read a trace of one request through a production LLM app.", apply: "Capstone: build, eval suite and monitoring plan.", resources: [R.aiEng, R.dmls] },
  { n: 25, phase: 5, title: "Red-teaming and launch", project: "capstone", concepts: ["Red-team planning", "Abuse and misuse cases", "Staged rollout and kill switches", "Launch metrics", "Communicating limitations"], code: "Run the capstone red-team script; read the findings.", apply: "Capstone: red-team report, launch plan, go/no-go memo.", resources: [R.hax, R.owasp] },
  { n: 26, phase: 5, title: "Portfolio and story", project: "capstone", concepts: ["Turning projects into a narrative", "Talking to executives vs. engineers", "What I'd do differently"], code: "—", apply: "Polish the portfolio, record a 10-minute talk, final expert-panel drill.", resources: [R.hax] },
];

export const PROJECTS: Project[] = [
  { id: "p1", code: "P1", title: "Churn: who to save, and at what cost", kind: "Classic ML", data: "Public telecom churn data", weeks: [5, 8], problem: "Which customers should get a retention offer this month to maximise retained revenue minus offer costs? The same decision a LoyalGenie merchant faces with lapsing members.", lessons: ["Turning a business goal into a target; spotting leakage", "Why accuracy misleads on imbalanced data", "Choosing a threshold from costs", "Fairness slices", "Designing the A/B test", "Stretch: uplift modelling"], done: "Beats the best simple rule on net revenue, with the threshold justified in money and fairness findings stated honestly.", resources: [R.telco, R.mlcc] },
  { id: "p2", code: "P2", title: "DPDP compliance copilot", kind: "LLM + RAG", data: "India's DPDP Act and rules", weeks: [13, 16], problem: "Can an assistant answer founders' data-protection questions accurately, cite the exact clause, and say \"I don't know\" when the law is silent?", lessons: ["RAG end to end on a legal text", "Retrieval vs. generation failures", "Hallucination control and refusals", "High-stakes UX", "Prompt-injection resistance"], done: "At least 90% citation accuracy on answerable questions and a measured refusal rate on unanswerable ones.", resources: [R.dpdp, R.dpdpPrs, R.eugeneYan] },
  { id: "p3", code: "P3", title: "Is our AI coach any good?", kind: "LLM evaluation", data: "Wordsmith (synthetic learner texts)", weeks: [17, 18], problem: "Is Wordsmith's feedback correct, specific, encouraging and useful — and does a cheaper model or new prompt make it better or worse?", lessons: ["Rubric design", "Human labelling and agreement", "LLM-as-a-judge, calibrated against humans", "Pairwise comparisons and judge biases", "Evaluation → product decisions"], done: "A judge that agrees with human ratings at a stated level, a recommendation backed by numbers, and a reusable eval suite.", resources: [R.hamelEvals, R.hamelJudge] },
  { id: "p4", code: "P4", title: "Merchant growth agent", kind: "Agentic system", data: "UCI Online Retail, LoyalGenie framing", weeks: [20, 22], problem: "Can an agent find a real opportunity in a merchant's data, propose and draft a campaign with a budget, and wait for approval before anything is sent?", lessons: ["Workflow vs. agent", "Tool design", "Guardrails: read-only, spend caps, approvals", "Agent evaluation on 30 scenarios", "Indirect prompt injection"], done: "Zero unapproved actions, measured success rate and cost per task, and an honest note on where a workflow would be better.", resources: [R.retail, R.agents] },
  { id: "capstone", code: "C", title: "FamCircle Smart Safety", kind: "ML + LLM + workflow, at scale", data: "FamCircle, synthetic then opt-in beta", weeks: [23, 26], problem: "Can FamCircle notice what's unusual (\"Meera usually reaches school by 8:10\"), tell the family calmly and accurately, and help them check in, without false alarms, creepiness or privacy harm?", lessons: ["Routine models and anomaly detection", "Calm, grounded LLM messages", "Check-in workflow with escalation", "Consent, children's data, DPDP", "Cost, monitoring and staged rollout"], done: "A tolerable, measured false-alarm rate; consent and misuse protections designed in; a launch decision defensible to a data scientist, an ML engineer and a CEO.", resources: [R.nist, R.dpdp, R.hax] },
];

export const ALL_RESOURCES: (Resource & { weeks: number[] })[] = (() => {
  const map = new Map<string, Resource & { weeks: number[] }>();
  for (const w of WEEKS) for (const r of w.resources) {
    const cur = map.get(r.url) ?? { ...r, weeks: [] };
    cur.weeks.push(w.n);
    map.set(r.url, cur);
  }
  return [...map.values()];
})();

export const phaseOf = (week: number) => PHASES.find((p) => week >= p.weeks[0] && week <= p.weeks[1])!;
export const projectById = (id: string) => PROJECTS.find((p) => p.id === id);
