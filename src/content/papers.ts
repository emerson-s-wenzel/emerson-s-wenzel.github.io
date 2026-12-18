import type { ArtKind } from "@/components/WatercolorArt";

export interface PaperItem {
  id: string;
  title: string;
  shortTitle: string;
  date: string;
  year: string;
  venue: string;
  shortVenue: string;
  category: "RecSys & LLMs" | "Multi-Agent RL" | "Climate & NLP";
  authors: string[];
  cardSummary: string;
  summary: string;
  art: ArtKind;
  tilt: string;
  figure?: string;
  figureAlt?: string;
  links: { label: string; url: string }[];
}

export const RESUME_URL =
  "https://drive.google.com/file/d/1W75p2F0DJSI_s2q9Tx7ZZzvYxC8oOx1j/view?usp=sharing";

export const PAPERS: PaperItem[] = [
  {
    id: "w-cikm",
    title: "Beyond Posts: Recommending Conversations in Threads Feed",
    shortTitle: "Conversations in Feed",
    date: "2026",
    year: "2026",
    venue: "CIKM 2026 (Accepted)",
    shortVenue: "CIKM 2026",
    category: "RecSys & LLMs",
    authors: ["Emerson Wenzel", "Meta Threads Ranking Team"],
    cardSummary:
      "Recommending whole conversations on Threads: +7.21% app sessions and +5.44% time spent.",
    summary:
      "Production system powering Conversations in Feed (CIF) on Threads: combines LLM-derived reply quality inventory filters, reply-aware incremental-value signal debiasing, cross-surface sequence modeling, and a Group ID redundancy-suppression mechanism (+7.21% sessions, +7.05% impressions, +5.44% time spent).",
    art: "bubbles",
    tilt: "-0.5deg",
    figure: "/figures/cikm-conversations.png",
    figureAlt: "Conversation tree and possible conversation chains from Beyond Posts (CIKM 2026)",
    links: [
      {
        label: "PDF (OpenReview)",
        url: "https://openreview.net/pdf?id=8MdiAOV4Ez",
      },
      {
        label: "OpenReview",
        url: "https://openreview.net/forum?id=8MdiAOV4Ez",
      },
    ],
  },
  {
    id: "w-formic",
    title: "ForMIC: Foraging via Multiagent RL with Implicit Communication",
    shortTitle: "ForMIC: Foraging via Multiagent RL with Implicit Communication",
    date: "Feb 2022",
    year: "2022",
    venue: "IEEE Robotics and Automation Letters (RA-L) · ICRA Poster",
    shortVenue: "IEEE RA-L 2022",
    category: "Multi-Agent RL",
    authors: ["Samuel Shaw", "Emerson Wenzel", "Alexis Walker", "Guillaume Sartoretti"],
    cardSummary: "Shaw, Wenzel, et al. ICRA poster presentation.",
    summary:
      "Decentralized multi-agent reinforcement learning for swarm foraging with learned implicit communication and curriculum training, scaling coordination without explicit message channels.",
    art: "swarm",
    tilt: "0.5deg",
    figure: "/figures/formic.jpg",
    figureAlt: "ForMIC ant swarm foraging cover illustration",
    links: [
      { label: "Paper (IEEE)", url: "https://doi.org/10.1109/lra.2022.3152688" },
      { label: "arXiv", url: "https://arxiv.org/abs/2006.08152" },
    ],
  },
  {
    id: "w-primal2",
    title: "PRIMAL2: Pathfinding via Reinforcement and Imitation Multi-Agent Learning, Lifelong",
    shortTitle: "PRIMAL2: Pathfinding via Reinforcement and Imitation Multi-Agent Learning, Lifelong",
    date: "Mar 2021",
    year: "2021",
    venue: "IEEE Robotics and Automation Letters (RA-L) · ICRA Poster",
    shortVenue: "IEEE RA-L 2021",
    category: "Multi-Agent RL",
    authors: ["Mehul Damani", "Zhiyao Luo", "Emerson Wenzel", "Guillaume Sartoretti"],
    cardSummary: "Damani, Luo, Wenzel, et al. ICRA poster presentation.",
    summary:
      "Distributed lifelong multi-agent pathfinding combining reinforcement and imitation learning with learned convention formation, scaling to up to 2,048 agents in structured environments.",
    art: "grid",
    tilt: "-0.4deg",
    figure: "/figures/primal2.png",
    figureAlt: "PRIMAL2 structured multi-agent lifelong pathfinding grid environment",
    links: [
      { label: "Paper (IEEE)", url: "https://doi.org/10.1109/lra.2021.3062803" },
      { label: "arXiv", url: "https://arxiv.org/abs/2010.08184" },
    ],
  },
  {
    id: "w-nature",
    title: "Real-time data from mobile platforms to evaluate sustainable transportation infrastructure",
    shortTitle:
      "Real-time data from mobile platforms to evaluate sustainable transportation infrastructure",
    date: "Jun 2020",
    year: "2020",
    venue: "Nature Sustainability",
    shortVenue: "Nature Sustainability 2020",
    category: "Climate & NLP",
    authors: [
      "Omar Isaac Asensio",
      "Kevin Alvarez",
      "Arielle Dror",
      "Emerson Wenzel",
      "Catharina Hollauer",
      "Sooji Ha",
    ],
    cardSummary:
      "Asensio, Alvarez, Dror, Wenzel, et al. Sentiment models over 140K+ EV charging reviews.",
    summary:
      "Large-scale supervised NLP evaluation of 140,000+ real-time mobile user reviews across 20,000+ public and private electric vehicle charging stations to measure infrastructure reliability and equity.",
    art: "map",
    tilt: "-0.5deg",
    links: [
      { label: "Nature Sustainability", url: "https://www.nature.com/articles/s41893-020-0533-6" },
      { label: "DOI", url: "https://doi.org/10.1038/s41893-020-0533-6" },
    ],
  },
];
