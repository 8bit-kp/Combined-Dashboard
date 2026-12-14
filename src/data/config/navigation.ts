import type { NavGroup } from "@/types/navigation";

/** Sidebar information architecture (docs/references/NAVIGATION_MAP.md, DESIGN_INSPIRATION §4.6). */
export const navigation = [
  {
    id: "overview",
    label: "Overview",
    items: [
      {
        id: "executive",
        screen: "S01",
        label: "Executive overview",
        href: "/",
        icon: "overview",
        description: "Board-level view of security posture, scorecard metrics and risk indicators.",
        children: [
          {
            id: "security-score",
            screen: "S02",
            label: "Security score",
            href: "/security-score",
            description: "How the overall score is built from six pillars, and what would move it.",
          },
        ],
      },
    ],
  },
  {
    id: "security",
    label: "Security",
    items: [
      {
        id: "protection",
        screen: "S03",
        label: "Protection controls",
        href: "/protection-controls",
        icon: "protection",
        description: "Identity, endpoint and vulnerability controls against their targets.",
        children: [
          {
            id: "patch-compliance",
            screen: "S04",
            label: "Patch compliance",
            href: "/protection-controls/patch-compliance",
            description: "Remediation within SLA by severity and device group, with open findings.",
          },
        ],
      },
      {
        id: "human-layer",
        screen: "S05",
        label: "Human layer",
        href: "/human-layer",
        icon: "human",
        description: "Phishing resilience, training completion and reporting behaviour by department.",
      },
      {
        id: "detection-response",
        screen: "S06",
        label: "Detection & response",
        href: "/detection-response",
        icon: "detection",
        description: "How fast threats are detected and contained, and what was found this month.",
      },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    items: [
      {
        id: "managed-services",
        screen: "S07",
        label: "Managed services",
        href: "/managed-services",
        icon: "services",
        description: "Service desk performance, SLAs, backups and project delivery.",
      },
      {
        id: "compliance",
        screen: "S08",
        label: "Compliance",
        href: "/compliance",
        icon: "compliance",
        description: "Framework coverage, policies, audit readiness and cyber-insurance controls.",
      },
    ],
  },
  {
    id: "platform",
    label: "Platform",
    items: [
      {
        id: "integrations",
        screen: "S09",
        label: "Integrations",
        href: "/integrations",
        icon: "integrations",
        description: "The tools that feed this dashboard, their sync health and data freshness.",
      },
    ],
  },
] as const satisfies readonly NavGroup[];
