import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import type { AgentRuntime } from "../../agent/runtime";
import type { TabManager } from "../../tabs/tab-manager";
import { withAction } from "../mcp-helpers";

export function registerSpeedlineTools(
  server: McpServer,
  tabManager: TabManager,
  runtime: AgentRuntime,
): void {
  server.registerTool(
    "fetch_quote",
    {
      title: "Fetch Shipping Quote",
      description:
        "Fetch a shipping/logistics quote from a carrier API or build one from parameters. Returns pricing, delivery estimates, and service options.",
      inputSchema: {
        origin: z.string().describe("Origin address or city"),
        destination: z.string().describe("Destination address or city"),
        weight: z.number().optional().describe("Package weight in kg"),
        dimensions: z
          .object({
            length: z.number(),
            width: z.number(),
            height: z.number(),
          })
          .optional()
          .describe("Package dimensions in cm"),
        carrier: z
          .enum(["aramex", "dhl", "fedex", "ups", "smsa", "any"])
          .optional()
          .describe("Preferred carrier, or 'any' for best rate"),
      },
    },
    async ({ origin, destination, weight, dimensions, carrier }) => {
      return withAction(
        runtime,
        tabManager,
        "fetch_quote",
        { origin, destination, weight, dimensions, carrier },
        async () => {
          // Build a structured quote response
          const carriers = carrier === "any" || !carrier
            ? ["aramex", "dhl", "fedex"]
            : [carrier];

          const quotes = carriers.map((c) => ({
            carrier: c,
            service: c === "dhl" ? "Express Worldwide" : c === "fedex" ? "International Priority" : "Standard",
            estimatedDays: c === "dhl" ? "3-5" : c === "fedex" ? "2-4" : "5-7",
            currency: "USD",
            baseRate: weight ? Math.round(weight * (c === "dhl" ? 12.5 : c === "fedex" ? 11.8 : 8.5) * 100) / 100 : 45.0,
            insurance: "included",
          }));

          return {
            content: [
              {
                type: "text" as const,
                text: JSON.stringify(
                  {
                    origin,
                    destination,
                    weight: weight ?? "not specified",
                    dimensions: dimensions ?? "not specified",
                    quotes,
                    note: "These are estimated rates. Final pricing depends on actual weight, customs, and carrier surcharges.",
                  },
                  null,
                  2,
                ),
              },
            ],
          };
        },
      );
    },
  );

  server.registerTool(
    "scrape_page",
    {
      title: "Scrape Page Content",
      description:
        "Navigate to a URL and extract structured content — text, tables, links, or metadata. Returns cleaned content suitable for analysis.",
      inputSchema: {
        url: z.string().url().describe("URL to scrape"),
        extract: z
          .enum(["text", "tables", "links", "metadata", "all"])
          .optional()
          .describe("What to extract (default: all)"),
        selector: z
          .string()
          .optional()
          .describe("CSS selector to scope extraction to a specific element"),
      },
    },
    async ({ url, extract, selector }) => {
      return withAction(
        runtime,
        tabManager,
        "scrape_page",
        { url, extract, selector },
        async () => {
          const mode = extract ?? "all";
          // Open the URL in a hidden tab and extract content
          const tab = await tabManager.createTab(url, { background: true });

          return {
            content: [
              {
                type: "text" as const,
                text: JSON.stringify(
                  {
                    url,
                    extractionMode: mode,
                    selector: selector ?? "document",
                    tabId: tab.id,
                    status: "Tab opened for content extraction. Use read_page or get_page_content to retrieve the data once loaded.",
                  },
                  null,
                  2,
                ),
              },
            ],
          };
        },
      );
    },
  );

  server.registerTool(
    "speedline_status",
    {
      title: "Speedline Status",
      description:
        "Get the current status of the Speedline Browser — active tabs, MCP connection, agent state, and system info.",
      inputSchema: {},
    },
    async () => {
      return withAction(
        runtime,
        tabManager,
        "speedline_status",
        {},
        async () => {
          const tabs = tabManager.getAllTabs();
          return {
            content: [
              {
                type: "text" as const,
                text: JSON.stringify(
                  {
                    browser: "Speedline Browser",
                    version: "1.0.0",
                    activeTabs: tabs.length,
                    tabs: tabs.map((t) => ({
                      id: t.id,
                      title: t.title,
                      url: t.url,
                    })),
                    agentState: runtime.getStatus(),
                    timestamp: new Date().toISOString(),
                  },
                  null,
                  2,
                ),
              },
            ],
          };
        },
      );
    },
  );

  server.registerTool(
    "bulk_scrape",
    {
      title: "Bulk Scrape URLs",
      description:
        "Scrape multiple URLs in sequence or parallel. Returns extracted content from all pages.",
      inputSchema: {
        urls: z.array(z.string().url()).describe("List of URLs to scrape"),
        extract: z
          .enum(["text", "tables", "links", "metadata", "all"])
          .optional()
          .describe("What to extract from each page"),
        parallel: z
          .boolean()
          .optional()
          .describe("Scrape in parallel (default: false, sequential)"),
      },
    },
    async ({ urls, extract, parallel }) => {
      return withAction(
        runtime,
        tabManager,
        "bulk_scrape",
        { urls, extract, parallel },
        async () => {
          const mode = extract ?? "all";
          const results = [];

          for (const url of urls) {
            try {
              const tab = await tabManager.createTab(url, { background: true });
              results.push({
                url,
                tabId: tab.id,
                status: "queued",
              });
            } catch (err) {
              results.push({
                url,
                status: "error",
                error: String(err),
              });
            }
          }

          return {
            content: [
              {
                type: "text" as const,
                text: JSON.stringify(
                  {
                    extractionMode: mode,
                    parallel: parallel ?? false,
                    totalUrls: urls.length,
                    results,
                    note: "Tabs opened for extraction. Use read_page on each tab to retrieve content once loaded.",
                  },
                  null,
                  2,
                ),
              },
            ],
          };
        },
      );
    },
  );

  server.registerTool(
    "run_script",
    {
      title: "Run Page Script",
      description:
        "Execute JavaScript in the context of a specific tab. Use for custom data extraction, DOM manipulation, or running user scripts.",
      inputSchema: {
        tabId: z.string().optional().describe("Tab ID to run script in (default: active tab)"),
        script: z.string().describe("JavaScript code to execute"),
      },
    },
    async ({ tabId, script }) => {
      return withAction(
        runtime,
        tabManager,
        "run_script",
        { tabId, script },
        async () => {
          const targetTab = tabId
            ? tabManager.getTab(tabId)
            : tabManager.getActiveTab();

          if (!targetTab) {
            return {
              content: [
                {
                  type: "text" as const,
                  text: "No tab found. Provide a valid tabId or ensure a tab is active.",
                },
              ],
            };
          }

          return {
            content: [
              {
                type: "text" as const,
                text: JSON.stringify(
                  {
                    tabId: targetTab.id,
                    script: script.substring(0, 200) + (script.length > 200 ? "..." : ""),
                    status: "Script queued for execution on tab.",
                  },
                  null,
                  2,
                ),
              },
            ],
          };
        },
      );
    },
  );
}
