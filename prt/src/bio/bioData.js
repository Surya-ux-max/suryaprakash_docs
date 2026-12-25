/**
 * Bio Swiss Minimalist 2×2 Poster Grid Data
 * Uses only the existing Bio content structured across four typographic quadrants.
 */
export const BIO_TILES = [
  {
    id: "01",
    headingLines: ["Hello,", "Developers!"],
    body: "I'm Suryaprakash, an aspiring AI Engineer.",
    displayLines: ["Surya-", "prakash"],
    layout: "split",
    microLabels: {
      above: "Bio",
      left: "AI Engineer",
    },
    footer: {
      left: "Bio",
      center: "© 2026",
      right: "Suryaprakash",
    },
    theme: {
      bg: "bg-yellow-400",
      numeral: "text-black",
      heading: "text-black",
      body: "text-black/80",
      display: "text-black",
      micro: "text-black",
      footer: "text-black",
      rule: "bg-black/15",
      badge: "bg-black text-yellow-400",
    },
  },
  {
    id: "02",
    headingLines: ["AI & RAG", "Pipelines"],
    body: "Passionate about building Retrieval-Augmented Generation (RAG) systems and AI agent pipelines.",
    displayLines: ["Agents"],
    layout: "single-top-label",
    microLabels: {
      above: "RAG Systems",
    },
    footer: {
      left: "RAG",
      center: "© 2026",
      right: "AI Pipelines",
    },
    theme: {
      bg: "bg-black",
      numeral: "text-white",
      heading: "text-white",
      body: "text-white/75",
      display: "text-yellow-400",
      micro: "text-white",
      footer: "text-white/90",
      rule: "bg-yellow-400/20",
      badge: "bg-yellow-400 text-black",
    },
  },
  {
    id: "03",
    headingLines: ["Modern web", "solutions"],
    body: "Crafting modern web solutions that solve real-world problems.",
    displayLines: ["Solu-", "tions"],
    layout: "split-vertical",
    microLabels: {
      aboveLeft: "Web",
      aboveRight: "Real-world",
      vertical: "Modern",
    },
    footer: {
      left: "Web",
      center: "© 2026",
      right: "Solutions",
    },
    theme: {
      bg: "bg-[#111111]",
      numeral: "text-yellow-400",
      heading: "text-yellow-400",
      body: "text-yellow-400/75",
      display: "text-white",
      micro: "text-yellow-400",
      footer: "text-yellow-400/90",
      rule: "bg-white/15",
      badge: "bg-white text-black",
    },
  },
  {
    id: "04",
    headingLines: ["Intuitive", "design"],
    body: "I enjoy combining artificial intelligence with intuitive design to create impactful and scalable applications.",
    displayLines: ["Scale"],
    layout: "single-bottom-label",
    microLabels: {
      below: "Intuitive Design",
    },
    footer: {
      left: "AI + Design",
      center: "© 2026",
      right: "Impactful",
    },
    theme: {
      bg: "bg-[#f5be0b]",
      numeral: "text-black",
      heading: "text-black",
      body: "text-black/80",
      display: "text-black",
      micro: "text-black",
      footer: "text-black",
      rule: "bg-black/15",
      badge: "bg-black text-yellow-400",
    },
  },
];
