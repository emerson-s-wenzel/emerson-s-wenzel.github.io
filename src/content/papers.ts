export interface PaperItem {
  title: string;
  date: string;
  year: string;
  venue: string;
  category: "Multi-Agent RL" | "Climate & NLP";
  authors: string[];
  summary: string;
  links: { label: string; url: string }[];
}

export const PAPERS: PaperItem[] = [
  {
    title: "ForMIC: Foraging via Multiagent RL With Implicit Communication",
    date: "Feb 2022",
    year: "2022",
    venue: "IEEE Robotics and Automation Letters (RA-L)",
    category: "Multi-Agent RL",
    authors: ["Samuel Shaw", "Emerson Wenzel", "Alexis Walker", "Guillaume Sartoretti"],
    summary:
      "Multi-agent reinforcement learning for decentralized swarm foraging using learned implicit communication and local coordination without explicit message-passing channels.",
    links: [
      { label: "Paper (IEEE)", url: "https://doi.org/10.1109/lra.2022.3152688" },
      { label: "arXiv", url: "https://arxiv.org/abs/2006.08152" },
    ],
  },
  {
    title: "PRIMAL₂: Pathfinding Via Reinforcement and Imitation Multi-Agent Learning — Lifelong",
    date: "Mar 2021",
    year: "2021",
    venue: "IEEE Robotics and Automation Letters (RA-L)",
    category: "Multi-Agent RL",
    authors: ["Mehul Damani", "Zhiyao Luo", "Emerson Wenzel", "Guillaume Sartoretti"],
    summary:
      "Distributed lifelong multi-agent pathfinding combining reinforcement and imitation learning with learned convention formation, scaling to highly structured warehouse-like environments.",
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
      "Large-scale supervised NLP evaluation of real-time mobile user reviews across public and private electric vehicle charging networks to identify reliability and equity gaps.",
    links: [
      { label: "Nature Sustainability", url: "https://www.nature.com/articles/s41893-020-0533-6" },
      { label: "DOI", url: "https://doi.org/10.1038/s41893-020-0533-6" },
    ],
  },
  {
    title: "Evaluating electric vehicle user mobility data using neural network-based language models",
    date: "Jan 2019",
    year: "2019",
    venue: "Transportation Research Board (TRB) 98th Annual Meeting",
    category: "Climate & NLP",
    authors: ["Kevin Alvarez", "Arielle Dror", "Emerson Wenzel", "Omar Isaac Asensio"],
    summary:
      "Neural language model classification of electric vehicle driver feedback and mobility logs to measure charging station performance at scale.",
    links: [
      {
        label: "NSF PAR",
        url: "https://par.nsf.gov/biblio/10086805-evaluating-electric-vehicle-user-mobility-data-using-neural-network-based-language-models",
      },
    ],
  },
];
