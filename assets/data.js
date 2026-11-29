/* ------------------------------------------------------------------
   All site content lives here. Edit this file to add news or papers.
   (Loaded with a plain <script> tag so the site also works when you
   double-click index.html, with no server needed.)
------------------------------------------------------------------- */
window.SITE = {
  name: "Ong Shao Yong",
  me: "Shao Yong Ong", // how your name appears in author lists (gets bolded)
  role: "PhD student, Computer Science",
  affiliation: "National University of Singapore",
  location: "Singapore",
  email: { user: "ongshaoyong", domain: "u.nus.edu" },
  links: {
    scholar: "https://scholar.google.com/citations?user=ck3nuhcAAAAJ&hl=en",
    github: "https://github.com/shaoyong7/",
    linkedin: "https://www.linkedin.com/in/ong-shao-yong-4b85861b5/",
  },
  updated: "Nov 2026",

  // HTML allowed in bio paragraphs
  bio: [
    "I'm a PhD student in Computer Science at the <a href=\"https://www.nus.edu.sg/\">National University of Singapore</a>, advised by <a href=\"https://www.comp.nus.edu.sg/~lowkh/\">Prof. Bryan Kian Hsiang Low</a>. My PhD is supported by the AI Singapore PhD Fellowship.",
  ],
  // One-line orientation at the top of the Research page.
  researchLine: "I work on multi-agent systems and resource-efficient LLM training.",

  // Research summary, shown on the Home page card.
  interest:
    "I work on making LLM-based systems learn and discover more efficiently. Specifically, I study how groups of agents can collaborate to solve open-ended problems, and how we can post-train language models with less data and compute.",
  // About page key facts (HTML allowed). A fact can have `sub` bullets.
  facts: [
    { html: "PhD student in Computer Science (Artificial Intelligence) at the <a href=\"https://www.nus.edu.sg/\">National University of Singapore</a>, advised by <a href=\"https://www.comp.nus.edu.sg/~lowkh/\">Prof. Bryan Kian Hsiang Low</a>" },
    { html: "<b>Awards:</b> AI Singapore PhD Fellowship; DSO-AISG PhD Award" },
    {
      html: "<b>Research interests:</b>",
      sub: [
        "Multi-Agent Systems: how groups of LLM agents collaborate to solve open-ended problems",
        "Resource-Efficient LLM Training: adapting language models with less data and compute",
      ],
    },
  ],

  beyond:
    "I spend my free time on the tennis courts or at the bouldering gym. My mood for the week depends entirely on the latest Liverpool result.",

  education: [
    { date: "2025–now", what: "PhD, Computer Science (Artificial Intelligence)", where: "National University of Singapore", note: "Advisor: Prof. Bryan Kian Hsiang Low" },
    { date: "2021–2025", what: "B.Eng. (Honours), Computer Engineering", where: "National University of Singapore", note: "Second major in Data Analytics · First Class Honours" },
    { date: "2023", what: "Student exchange", where: "University of North Carolina at Chapel Hill", note: "" },
  ],

  // newest first. Keep dates at month granularity.
  news: [
    { date: "Sep 2026", html: "<b>JoBS</b> accepted to <b>NeurIPS 2026</b>." },
    { date: "Jul 2026", html: "<b>JoBS</b> selected for an <b>Oral</b> presentation at the ICML 2026 DEMO Workshop." },
    { date: "Jul 2026", html: "<b>CORAL</b> accepted to <b>COLM 2026</b>." },
    { date: "Aug 2025", html: "Started my PhD at NUS." },
  ],

  publications: [
    {
      id: "jobs",
      theme: "post",
      year: 2026,
      featured: true,
      title: "Rethinking Bayesian Optimization for Co-Optimizing LLM Training Configurations",
      short: "JoBS",
      authors: [
        "Zhiliang Chen*", "Alfred Wei Lun Leong*", "Shao Yong Ong*", "Apivich Hemachandra",
        "Gregory Kang Ruey Lau", "Chuan-Sheng Foo", "Zhengyuan Liu", "Nancy F. Chen",
        "Bryan Kian Hsiang Low",
      ],
      venues: [
        { label: "NeurIPS 2026", strong: true },
        {
          label: "ICML 2026 DEMO Workshop",
          note: "Oral",
          title: "Decision-Making from Offline Datasets to Online Adaptation: Black-Box Optimization to Reinforcement Learning",
        },
      ],
      summary:
        "JoBS co-optimizes an LLM's training data and model configuration with Bayesian optimization. A scaling-law-inspired predictor, learned from short training runs, lets most of the budget go to search instead of full training runs.",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2602.08351" },
        { label: "OpenReview", url: "https://openreview.net/forum?id=wnx1jHSGTn" },
        { label: "Code", url: "https://github.com/chenzhiliang94/BO-for-LLMs" },
      ],
      figure: "assets/fig-jobs.png",
      figureAlt: "JoBS overview: a predictor learned from short training runs feeds Bayesian optimization over joint data and model configurations.",
      note: "* equal contribution",
    },
    {
      id: "coral",
      theme: "agents",
      year: 2026,
      featured: true,
      title: "CORAL: Towards Autonomous Multi-Agent Evolution for Open-Ended Discovery",
      short: "CORAL",
      authors: [
        "Ao Qu", "Han Zheng", "Zijian Zhou", "Yihao Yan", "Yihong Tang", "Shao Yong Ong",
        "Fenglu Hong", "Kaichen Zhou", "Chonghe Jiang", "Minwei Kong", "Jiacheng Zhu",
        "Xuan Jiang", "Sirui Li", "Cathy Wu", "Bryan Kian Hsiang Low", "Jinhua Zhao", "Paul Pu Liang",
      ],
      collapse: true,
      venues: [{ label: "COLM 2026", strong: true }],
      summary:
        "CORAL lets LLM agents, instead of fixed heuristics, drive the evolutionary search for solutions to open-ended problems, with shared persistent memory and asynchronous execution. It sets new state-of-the-art results on mathematical, algorithmic and systems optimization tasks, including Anthropic's kernel engineering task.",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2604.01658" },
        { label: "Code", url: "https://github.com/Human-Agent-Society/CORAL" },
      ],
      figure: "assets/fig-coral.png",
      figureAlt: "CORAL compares fixed evolutionary search, autonomous single-agent evolution and autonomous multi-agent evolution.",
    },
  ],

  awards: [
    { what: "AI Singapore PhD Fellowship", where: "PhD, NUS" },
    { what: "DSO-AISG PhD Award", where: "PhD, NUS" },
  ],
};
