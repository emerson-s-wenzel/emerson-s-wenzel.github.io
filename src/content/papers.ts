export interface PaperItem {
  title: string;
  date: string;
  year: string;
  venue: string;
  category: "RecSys & LLMs" | "Multi-Agent RL" | "Climate & NLP";
  authors: string[];
  summary: string;
  links: { label: string; url: string }[];
}

export const PAPERS: PaperItem[] = [
  {
    title: "Beyond Posts: Recommending Conversations in Threads Feed",
    date: "2026",
    year: "2026",
    venue: "CIKM 2026 (Accepted)",
    category: "RecSys & LLMs",
    authors: ["Emerson Wenzel", "Meta Threads Ranking Team"],
    summary:
      "Production system powering Conversations in Feed (CIF) on Threads: combines LLM-derived reply quality inventory filters, reply-aware incremental-value signal debiasing, cross-surface sequence modeling, and a Group ID redundancy-suppression mechanism (+7.21% sessions, +7.05% impressions, +5.44% time spent).",
    links: [
      {
        label: "Preprint PDF",
        url: "https://drive.google.com/file/d/1WixV264s4dk-1oL-ZiM_Vt505J6gRoUz/view?usp=sharing",
      },
    ],
  },
  {
    title: "ForMIC: Foraging via Multiagent RL with Implicit Communication",
    date: "Feb 2022",
    year: "2022",
    venue: "IEEE Robotics and Automation Letters (RA-L) · ICRA Poster",
    category: "Multi-Agent RL",
    authors: ["Samuel Shaw", "Emerson Wenzel", "Alexis Walker", "Guillaume Sartoretti"],
    summary:
      "Decentralized multi-agent reinforcement learning for swarm foraging with learned implicit communication and curriculum training, scaling coordination without explicit message channels.",
    links: [
      { label: "Paper (IEEE)", url: "https://doi.org/10.1109/lra.2022.3152688" },
      { label: "arXiv", url: "https://arxiv.org/abs/2006.08152" },
    ],
  },
  {
    title: "PRIMAL₂: Pathfinding via Reinforcement and Imitation Multi-Agent Learning — Lifelong",
    date: "Mar 2021",
    year: "2021",
    venue: "IEEE Robotics and Automation Letters (RA-L) · ICRA Poster",
    category: "Multi-Agent RL",
    authors: ["Mehul Damani", "Zhiyao Luo", "Emerson Wenzel", "Guillaume Sartoretti"],
    summary:
      "Distributed lifelong multi-agent pathfinding combining reinforcement and imitation learning with learned convention formation, scaling to up to 2,048 agents in structured environments.",
    links: [
      { label: "Paper (IEEE)", url: "https://doi.org/10.1109/lra.2021.3062803" },
      { label: "arXiv", url: "https://arxiv.org/abs/2010.08184" },
    ],
  },
  {
    title: "Real-time data from mobile platforms to evaluate sustainable transportation infrastructure",
    date: "Jun 2020",
    year: "2020",
    venue: "Nature Sustainability",
    category: "Climate & NLP",
    authors: [
      "Omar Isaac Asensio",
      "Kevin Alvarez",
      "Arielle Dror",
      "Emerson Wenzel",
      "Catharina Hollauer",
      "Sooji Ha",
    ],
    summary:
      "Large-scale supervised NLP evaluation of 140,000+ real-time mobile user reviews across 20,000+ public and private electric vehicle charging stations to measure infrastructure reliability and equity.",
    links: [
      { label: "Nature Sustainability", url: "https://www.nature.com/articles/s41893-020-0533-6" },
      { label: "DOI", url: "https://doi.org/10.1038/s41893-020-0533-6" },
    ],
  },
];
