import {
  Brain,
  Bot,
  BarChart3,
  Globe,
  Zap,
  Wrench,
  Cloud,
  Rocket,
  Layers,
} from "lucide-react";

export const SKILL_GROUPS = [
  {
    category: "AI & RAG",
    items: [
      {
        icon: <Brain size={48} />,
        title: "RAG Systems",
        desc: "Retrieval-Augmented Generation for context-aware AI.",
      },
      {
        icon: <Bot size={48} />,
        title: "AI Agents",
        desc: "Autonomous multi-agent system development.",
      },
      {
        icon: <BarChart3 size={48} />,
        title: "LLM Ops",
        desc: "Managing and scaling Large Language Models.",
      },
    ],
  },
  {
    category: "Development",
    items: [
      {
        icon: <Globe size={48} />,
        title: "Web Dev",
        desc: "Modern, high-performance responsive applications.",
      },
      {
        icon: <Zap size={48} />,
        title: "Full-Stack",
        desc: "End-to-end solution building from DB to UI.",
      },
      {
        icon: <Wrench size={48} />,
        title: "API Design",
        desc: "Robust and scalable backend architecture.",
      },
    ],
  },
  {
    category: "Cloud & Ops",
    items: [
      {
        icon: <Cloud size={48} />,
        title: "AWS Cloud",
        desc: "Leveraging Amazon Web Services for scalable infra.",
      },
      {
        icon: <Rocket size={48} />,
        title: "Automation",
        desc: "Intelligent workflow and pipeline design.",
      },
      {
        icon: <Layers size={48} />,
        title: "DevOps",
        desc: "Containerization and CI/CD best practices.",
      },
    ],
  },
];
