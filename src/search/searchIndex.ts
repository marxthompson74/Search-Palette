export type SearchItem =
  | {
      id: string;
      type: "route";
      title: string;
      keywords?: string[];
      routeName: string;
      params?: Record<string, any>;
      description?: string;
    }
  | {
      id: string;
      type: "action";
      title: string;
      keywords?: string[];
      run: () => void;
      description?: string;
    }
  | {
      id: string;
      type: "external";
      title: string;
      keywords?: string[];
      href: string;
      description?: string;
    };

export function buildSearchIndex(): SearchItem[] {
  return [
    {
      id: "home",
      type: "route",
      title: "Home",
      keywords: ["dashboard", "overview"],
      routeName: "home",
      description: "Main landing page",
    },
    {
      id: "reports",
      type: "route",
      title: "Reports",
      keywords: ["analytics", "history", "export"],
      routeName: "reports",
      description: "Reporting views and filters",
    },
    {
      id: "settings",
      type: "route",
      title: "Settings",
      keywords: ["preferences", "profile", "account"],
      routeName: "settings",
      description: "App preferences and profile",
    },

    // Actions are great for global operations
    {
      id: "action-new-report",
      type: "action",
      title: "Create a new report (demo action)",
      keywords: ["new", "create", "add"],
      description: "Just shows an alert in this sample",
      run: () => alert("Demo action: Create a new report"),
    },

    {
      id: "external-docs",
      type: "external",
      title: "Open Documentation (demo link)",
      keywords: ["help", "docs"],
      description: "Opens example.com in a new tab",
      href: "https://example.com",
    },
  ];
}
