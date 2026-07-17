import { defineTool } from "@lovable.dev/mcp-js";

const PROGRAMMES = [
  {
    name: "CivicEd Campus",
    status: "FLAGSHIP",
    description:
      "Redefining Civic Engagement and Democratic Action in Nigeria — a practical civic facilitation programme for students and youth leaders.",
  },
  {
    name: "PVC Drive",
    status: "ACTIVE",
    description:
      "Register. Collect. Vote. Mobilising young Nigerians to obtain their Permanent Voter Cards and show up at the polls.",
  },
  {
    name: "Rise Fellowship",
    status: "COMING SOON",
    description:
      "A leadership pipeline equipping the next wave of youth civic leaders across Africa.",
  },
  {
    name: "Accountability Watch",
    status: "COMING SOON",
    description:
      "Citizen-led monitoring of public officials, budgets, and campaign promises.",
  },
];

export default defineTool({
  name: "get_programmes",
  title: "List YRN programmes",
  description: "Return Youth Rise Network's programmes with their status and short descriptions.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(PROGRAMMES, null, 2) }],
    structuredContent: { programmes: PROGRAMMES },
  }),
});
