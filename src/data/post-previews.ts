export interface PostMetric {
  label: string;
  value: string;
}

export interface PostPreview {
  id: string;
  platform: "X" | "LinkedIn";
  authorName: string;
  authorMeta: string;
  avatarUrl?: string;
  body: string;
  publishedAt: string;
  url: string;
  mediaUrl?: string;
  mediaAlt?: string;
  metrics: PostMetric[];
  metricsCapturedAt?: string;
  unavailable?: boolean;
}

export const launchPostPreviews: PostPreview[] = [
  {
    id: "launch-x",
    platform: "X",
    authorName: "Taranjeet",
    authorMeta: "@taranjeetio",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/1618616760353316864/p9apeyr6_200x200.jpg",
    body: "Memory is what makes us human.\n\n@mem0ai has raised $24M to build the universal memory layer for AI.",
    publishedAt: "October 28, 2025",
    url: "https://x.com/taranjeetio/status/1983195339382501476",
    mediaUrl:
      "https://pbs.twimg.com/amplify_video_thumb/1983193967081701376/img/N5o3t6zBc_PyBDSY.jpg",
    mediaAlt: "Mem0 fundraising announcement video preview",
    metrics: [
      { label: "Views", value: "528K" },
      { label: "Likes", value: "1,594" },
      { label: "Reposts", value: "126" },
      { label: "Replies", value: "270" },
    ],
    metricsCapturedAt: "June 12, 2026",
  },
  {
    id: "launch-linkedin",
    platform: "LinkedIn",
    authorName: "Taranjeet Singh",
    authorMeta: "Mem0 CEO | Memory for AI Agents",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/1618616760353316864/p9apeyr6_200x200.jpg",
    body: "Mem0 has raised $24M to build the universal memory layer for AI.\n\nIntelligence needs memory & we're building it for everyone.",
    publishedAt: "October 28, 2025",
    url: "https://www.linkedin.com/posts/taranjeet7114_mem0-has-raised-24m-to-build-the-universal-ugcPost-7388959980764389377-8M_Z/",
    mediaUrl: "/launch-linkedin-media.png",
    mediaAlt: "Taranjeet Singh presenting the Mem0 fundraising announcement",
    metrics: [
      { label: "Reactions", value: "6,642" },
      { label: "Comments", value: "503" },
      { label: "Reposts", value: "141" },
    ],
    metricsCapturedAt: "June 12, 2026",
  },
];

export const socialPostPreviews: PostPreview[] = [
  {
    id: "social-linkedin-mem0-hiring",
    platform: "LinkedIn",
    authorName: "Taranjeet Singh",
    authorMeta: "Mem0 CEO | Memory for AI Agents",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/1618616760353316864/p9apeyr6_200x200.jpg",
    body: "Two years ago, it was just my co-founder and me. I had just moved from India for the first time, and he had just left his job at Tesla.\n\nToday, we're building the future of AI memory with Mem0.",
    publishedAt: "September 12, 2025",
    url: "https://www.linkedin.com/posts/activity-7372388077862002688-jpqF",
    mediaUrl: "/social-linkedin-mem0-hiring.png",
    mediaAlt: "Mem0 founders posing by a Y Combinator sign",
    metrics: [
      { label: "Reactions", value: "1,875" },
      { label: "Comments", value: "73" },
      { label: "Reposts", value: "10" },
    ],
    metricsCapturedAt: "June 14, 2026",
  },
  {
    id: "social-linkedin-mem0-offsite",
    platform: "LinkedIn",
    authorName: "Taranjeet Singh",
    authorMeta: "Mem0 CEO | Memory for AI Agents",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/1618616760353316864/p9apeyr6_200x200.jpg",
    body: "Last week, the entire Mem0 team went to Goa for our first offsite.\n\nBeing a remote team based across India and the US, everything we knew about each other came from online interactions. Meeting in person genuinely felt different.",
    publishedAt: "November 28, 2025",
    url: "https://www.linkedin.com/posts/activity-7400174288802074624-08Gn",
    mediaUrl: "/social-linkedin-mem0-offsite.png",
    mediaAlt: "The Mem0 team together at its first company offsite",
    metrics: [
      { label: "Reactions", value: "815" },
      { label: "Comments", value: "15" },
      { label: "Reposts", value: "4" },
    ],
    metricsCapturedAt: "June 14, 2026",
  },
  {
    id: "social-x-rag-vs-memory",
    platform: "X",
    authorName: "mem0",
    authorMeta: "@mem0ai",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2038726039153881088/b3jpb6xu_200x200.jpg",
    body: "RAG (Retrieval Augmented Generation) vs. Memory\n\nThese two terms are often confused, but they play very different roles. RAG grounds an LLM with external knowledge. A query is embedded, matched against a vector store, and the top chunks are injected into context.\n\nMemory is broader. It stores, processes, and later retrieves distilled knowledge that supports decisions.",
    publishedAt: "September 30, 2025",
    url: "https://x.com/mem0ai/status/1973119844309672317",
    metrics: [
      { label: "Views", value: "56.2K" },
      { label: "Likes", value: "593" },
      { label: "Reposts", value: "75" },
      { label: "Replies", value: "26" },
    ],
    metricsCapturedAt: "June 14, 2026",
  },
  {
    id: "social-x-agent-memory-types",
    platform: "X",
    authorName: "mem0",
    authorMeta: "@mem0ai",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2038726039153881088/b3jpb6xu_200x200.jpg",
    body: "AI Agent Memory isn't just bigger context windows. It's how agents actually learn, adapt, and evolve.\n\nContext windows only let a model see more of the conversation at once. Memory is different: it is what the agent keeps, updates, and recalls to guide decisions.",
    publishedAt: "September 22, 2025",
    url: "https://x.com/mem0ai/status/1970252276280250536",
    metrics: [
      { label: "Views", value: "38K" },
      { label: "Likes", value: "392" },
      { label: "Reposts", value: "35" },
      { label: "Replies", value: "27" },
    ],
    metricsCapturedAt: "June 14, 2026",
  },
  {
    id: "social-linkedin-agent-continuity",
    platform: "LinkedIn",
    authorName: "Taranjeet Singh",
    authorMeta: "Mem0 CEO | Memory for AI Agents",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/1618616760353316864/p9apeyr6_200x200.jpg",
    body: "Everyone is racing to build agents, but we're ignoring the most human part of intelligence.\n\nIn his chat with Dwarkesh, Andrej Karpathy put it in one line: AI agents today don't have continual learning. You can't tell them something and expect them to remember it.",
    publishedAt: "December 5, 2025",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7402768166810292224/",
    mediaUrl: "/social-linkedin-agent-continuity.png",
    mediaAlt:
      "Andrej Karpathy discussing continual learning for AI agents in a podcast",
    metrics: [
      { label: "Reactions", value: "259" },
      { label: "Comments", value: "15" },
      { label: "Reposts", value: "2" },
    ],
    metricsCapturedAt: "June 14, 2026",
  },
  {
    id: "social-mem0-architecture",
    platform: "X",
    authorName: "mem0",
    authorMeta: "@mem0ai",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2038726039153881088/b3jpb6xu_200x200.jpg",
    body: "How Mem0 works under the hood\n\nA technical walkthrough of the memory pipeline: context retrieval, extraction, memory updates, and storage.",
    publishedAt: "September 24, 2025",
    url: "https://x.com/mem0ai/status/1970946274711994721",
    mediaUrl:
      "https://pbs.twimg.com/amplify_video_thumb/1970944566887874560/img/Byi-JmVn2y1xjFXh.jpg",
    mediaAlt: "Animation illustrating how Mem0 works",
    metrics: [
      { label: "Views", value: "21.4K" },
      { label: "Likes", value: "294" },
      { label: "Reposts", value: "28" },
      { label: "Replies", value: "12" },
    ],
    metricsCapturedAt: "June 12, 2026",
  },
  {
    id: "social-linkedin-shared-memory",
    platform: "LinkedIn",
    authorName: "Taranjeet Singh",
    authorMeta: "Mem0 CEO | Memory for AI Agents",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/1618616760353316864/p9apeyr6_200x200.jpg",
    body: "The next big leap in AI won't come from bigger models. It'll come from agents that remember.\n\nSix months ago, everyone building AI agents cared about getting them to take action through tool calls, planning, and execution. Memory was always an afterthought. Now that's changing.\n\nThe best teams are starting with memory and designing around what needs to be remembered, not just what needs to be done.",
    publishedAt: "November 5, 2025",
    url: "https://www.linkedin.com/posts/activity-7391856406649475072-IQt1",
    metrics: [
      { label: "Reactions", value: "305" },
      { label: "Comments", value: "12" },
      { label: "Reposts", value: "6" },
    ],
    metricsCapturedAt: "June 14, 2026",
  },
  {
    id: "social-agent-memory-paper",
    platform: "X",
    authorName: "mem0",
    authorMeta: "@mem0ai",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2038726039153881088/b3jpb6xu_200x200.jpg",
    body: "Agent memory is still discussed as a retrieval problem.\n\n“Memory in the Age of AI Agents” argues that this framing is incomplete and treats memory as an evolving state inside the agent loop.",
    publishedAt: "January 15, 2026",
    url: "https://x.com/mem0ai/status/2011870851944296812",
    mediaUrl: "https://pbs.twimg.com/media/G-uZtpsbQAIBY5X.jpg?name=large",
    mediaAlt: "Visual accompanying a post about memory in AI agents",
    metrics: [
      { label: "Views", value: "14.4K" },
      { label: "Likes", value: "253" },
      { label: "Reposts", value: "43" },
      { label: "Replies", value: "18" },
    ],
    metricsCapturedAt: "June 12, 2026",
  },
  {
    id: "social-stateful-agents",
    platform: "X",
    authorName: "mem0",
    authorMeta: "@mem0ai",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2038726039153881088/b3jpb6xu_200x200.jpg",
    body: "Most AI agents today are still stateless. That’s why they don’t evolve over time.\n\nA stateful agent learns from interactions, stores what matters, and recalls it when needed.",
    publishedAt: "December 17, 2025",
    url: "https://x.com/mem0ai/status/2001327806064865785",
    mediaUrl: "https://pbs.twimg.com/media/G8Yki1UaAAAatqM.jpg?name=large",
    mediaAlt: "Comparison of stateless and stateful AI agents",
    metrics: [
      { label: "Views", value: "22.5K" },
      { label: "Likes", value: "293" },
      { label: "Reposts", value: "34" },
      { label: "Replies", value: "13" },
    ],
    metricsCapturedAt: "June 12, 2026",
  },
  {
    id: "social-x-temporal-memory",
    platform: "X",
    authorName: "mem0",
    authorMeta: "@mem0ai",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2038726039153881088/b3jpb6xu_200x200.jpg",
    body: "The hardest part about giving AI agents memory? Making them understand time.\n\nMost agents know what happened, but not when it happened.",
    publishedAt: "October 16, 2025",
    url: "https://x.com/mem0ai/status/1978839264822792219",
    mediaUrl: "https://pbs.twimg.com/media/G3Y_vICWcAEehvp.jpg?name=large",
    mediaAlt: "Diagram explaining timestamps and expiration in AI memory",
    metrics: [
      { label: "Views", value: "10.7K" },
      { label: "Likes", value: "183" },
      { label: "Reposts", value: "15" },
      { label: "Replies", value: "7" },
    ],
    metricsCapturedAt: "June 14, 2026",
  },
  {
    id: "social-gemini-mcp",
    platform: "X",
    authorName: "mem0",
    authorMeta: "@mem0ai",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2038726039153881088/b3jpb6xu_200x200.jpg",
    body: "New cookbook: Gemini 3 + Mem0 MCP\n\nA step-by-step guide to adding persistent, structured memory to a Gemini workflow using the Model Context Protocol.",
    publishedAt: "December 11, 2025",
    url: "https://x.com/mem0ai/status/1999166286509826110",
    mediaUrl: "https://pbs.twimg.com/media/G751_E8agAEdZmO.jpg?name=large",
    mediaAlt: "Gemini 3 and Mem0 MCP cookbook artwork",
    metrics: [
      { label: "Views", value: "14.9K" },
      { label: "Likes", value: "177" },
      { label: "Reposts", value: "16" },
      { label: "Replies", value: "9" },
    ],
    metricsCapturedAt: "June 12, 2026",
  },
  {
    id: "social-linkedin-context-windows",
    platform: "LinkedIn",
    authorName: "Taranjeet Singh",
    authorMeta: "Mem0 CEO | Memory for AI Agents",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/1618616760353316864/p9apeyr6_200x200.jpg",
    body: "Bigger context windows can't eliminate the need for memory.\n\nA context window defines how much information a model can see at once. Expanding it to 200K or even a million tokens helps with short-term recall, but it doesn't help the model remember.\n\nOnce the window slides, the model forgets everything outside it. It can't build on prior sessions, refine preferences, or evolve its understanding.",
    publishedAt: "October 9, 2025",
    url: "https://www.linkedin.com/posts/activity-7382129388043051008-a3Pl",
    metrics: [
      { label: "Reactions", value: "191" },
      { label: "Comments", value: "9" },
      { label: "Reposts", value: "1" },
    ],
    metricsCapturedAt: "June 14, 2026",
  },
  {
    id: "social-open-source-release",
    platform: "X",
    authorName: "mem0",
    authorMeta: "@mem0ai",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2038726039153881088/b3jpb6xu_200x200.jpg",
    body: "Mem0 v1.0.0 is live.\n\nFaster memory retrieval, new integrations, and major performance upgrades across SDKs.",
    publishedAt: "October 21, 2025",
    url: "https://x.com/mem0ai/status/1980680609304572042",
    mediaUrl: "https://pbs.twimg.com/media/G3zKe17XIAA9gma.jpg?name=large",
    mediaAlt: "Mem0 version 1.0 release artwork",
    metrics: [
      { label: "Views", value: "11.8K" },
      { label: "Likes", value: "150" },
      { label: "Reposts", value: "14" },
      { label: "Replies", value: "5" },
    ],
    metricsCapturedAt: "June 12, 2026",
  },
  {
    id: "social-linkedin-sam-altman-memory",
    platform: "LinkedIn",
    authorName: "Taranjeet Singh",
    authorMeta: "Mem0 CEO | Memory for AI Agents",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/1618616760353316864/p9apeyr6_200x200.jpg",
    body: "I liked how Sam Altman framed memory on Big Technology Podcast.\n\nWhat stood out was how early this still is. Most AI agents today are still largely stateless. They perform well within a session, but once it ends, context resets.",
    publishedAt: "January 8, 2026",
    url: "https://www.linkedin.com/posts/ugcPost-7415073431827763200-KHL4",
    mediaUrl: "/social-linkedin-sam-altman-memory.png",
    mediaAlt: "Sam Altman speaking on the Big Technology Podcast",
    metrics: [
      { label: "Reactions", value: "142" },
      { label: "Comments", value: "8" },
      { label: "Reposts", value: "1" },
    ],
    metricsCapturedAt: "June 14, 2026",
  },
];
