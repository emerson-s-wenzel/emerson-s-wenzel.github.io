export interface ProjectItem {
  name: string;
  year: string;
  description: string;
  tags: string[];
  links?: { label: string; url: string }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    name: "CUA Post-Training Study (SFT → RL)",
    year: "2026",
    description:
      "Empirical study training a 2B computer-use agent with supervised fine-tuning followed by reinforcement learning on interactive browser tasks.",
    tags: ["computer-use", "post-training", "RL", "agents"],
  },
  {
    name: "Paper Atlas",
    year: "2026",
    description:
      "Multi-signal ML literature discovery engine indexing 25,000+ 2026 papers with local GPU embeddings, hierarchical HDBSCAN clustering, author/lab reputation scoring, and an interactive 2D UMAP explorer.",
    tags: ["embeddings", "clustering", "research-tools", "agents"],
  },
  {
    name: "LLM RL from Scratch",
    year: "2026",
    description:
      "Clean PyTorch implementations of modern LLM post-training and policy optimization algorithms (PPO, GRPO, DPO, RLVR) built from first principles.",
    tags: ["pytorch", "RLVR", "GRPO", "post-training"],
  },
];
