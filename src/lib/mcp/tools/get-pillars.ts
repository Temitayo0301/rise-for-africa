import { defineTool } from "@lovable.dev/mcp-js";

const PILLARS = [
  { name: "Civic Education", description: "Equipping young people with the knowledge to engage democracy." },
  { name: "Democratic Participation", description: "Turning informed citizens into active voters and organisers." },
  { name: "Accountable Governance", description: "Holding leaders to account and defending human rights." },
];

export default defineTool({
  name: "get_pillars",
  title: "Three pillars",
  description: "Return YRN's three organising pillars.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(PILLARS, null, 2) }],
    structuredContent: { pillars: PILLARS },
  }),
});
