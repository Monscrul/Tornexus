export const site = process.env.SITE_URL || "http://localhost:3000";
export const email = process.env.CONTACT_EMAIL;
export const socials = [
  ["LinkedIn", process.env.LINKEDIN_URL],
  ["Facebook", process.env.FACEBOOK_URL],
];
export const founders: {
  name: string;
  role: string;
  bio: string;
  photo: string;
}[] = Array.from({ length: 3 }, () => ({
  name: "",
  role: "Co-founder",
  bio: "",
  photo: "",
}));
export const nav = [
  ["Home", "home"],
  ["Services", "services"],
  ["Our Approach", "approach"],
  ["About", "about"],
  ["Contact", "contact"],
];
export const services = [
  [
    "Cybersecurity Consultation",
    "Start here if you’re unsure what to address first.",
    "Walk through your main concerns with us and leave with a short list of improvements your team can start on.",
  ],
  [
    "Security Risk Assessment",
    "Find which weaknesses could interrupt your day-to-day operations.",
    "We review your processes, systems, and infrastructure, then map the gaps to the operations they could disrupt.",
  ],
  [
    "Digital Security Hardening",
    "Tighten who can access your accounts, tools, and shared files.",
    "Get recommendations on settings and access controls for everyday tasks, from onboarding staff to sharing company files.",
  ],
  [
    "Security Awareness",
    "Help your team spot and report phishing and payment scams.",
    "Work through familiar situations, such as a supplier asking to change payment details, and agree on how staff should report them.",
  ],
  [
    "Security Roadmapping",
    "Put known security improvements in order so your team can plan the work.",
    "Group improvements by urgency, cost, and who owns them, so your team can fit the work around business priorities.",
  ],
];
export const available = services.map(([name]) => name);
export const undecidedInterest = "Help me choose";
export const plannedResearch = {
  name: "Security Research & Development",
  description:
    "We plan to explore tools that detect unusual activity and help small teams make sense of security alerts.",
};
export const steps = [
  [
    "Discover",
    "Understand your systems, day-to-day operations and security concerns.",
  ],
  [
    "Assess",
    "Identify potential risks and where weaknesses could disrupt your business.",
  ],
  [
    "Strategize",
    "Choose practical next steps based on your priorities and resources.",
  ],
  [
    "Strengthen",
    "Support your team as it puts the agreed improvements into practice.",
  ],
  ["Evolve", "Revisit decisions as your business grows and threats change."],
];
export const audiences = [
  [
    "Small and medium-sized businesses",
    "Decide where a limited security budget can make the biggest difference.",
  ],
  [
    "Startups",
    "Set clear access rules as new people and tools join the business.",
  ],
  [
    "Retail and e-commerce",
    "Review how staff handle customer records and access storefronts.",
  ],
  [
    "Professional service firms",
    "Protect confidential client files across shared workspaces.",
  ],
  [
    "Educational institutions",
    "Manage changing access needs for students, faculty and staff.",
  ],
  [
    "Organizations in digital transformation",
    "Plan a move to new platforms without carrying over old permissions.",
  ],
];
