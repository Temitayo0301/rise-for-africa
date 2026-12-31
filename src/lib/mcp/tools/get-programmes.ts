import { defineTool } from "@lovable.dev/mcp-js";

const PROGRAMMES = [
  {
    name: "Youth PowerShift Symposium",
    status: "COMPLETED — 25 JUNE 2026",
    description:
      "A flagship youth civic engagement programme focused on democratic participation, governance, and youth engagement. Held at the University of Abuja; approximately 55 participants attended in person.",
    programmeCollaborators: ["Hope Behind Bars Africa", "Royal Norwegian Embassy in Nigeria"],
  },
  {
    name: "Founding Fireside Chat",
    status: "COMPLETED — 29 MAY 2026",
    description:
      "An early initiative creating space for conversations about governance, citizenship, and civic participation. The virtual session brought together more than 20 young Nigerians.",
  },
  {
    name: "Rise Dialogues",
    status: "INAUGURAL SESSION HELD — 14 AUGUST 2026",
    description:
      "A platform for conversations with relevant voices on governance, democracy, accountability, and civic participation.",
  },
  {
    name: "Accountability Watch",
    status: "INITIATIVE",
    description:
      "An initiative developed to promote public accountability, transparency, and citizen engagement.",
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
