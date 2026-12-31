import { defineTool } from "@lovable.dev/mcp-js";

const ABOUT = `Youth Rise Network (YRN) is a youth-led, nonpartisan civic organisation founded in Nigeria and built for Africa. Its work spans civic education, democratic participation, governance and public accountability, human rights and civic freedoms, youth leadership, research, policy engagement, and community action.

Tagline: Rise. Act. Change.
Founder: Temitayo Akinfe
Handle: @YouthRiseNetwork (across six platforms).`;

export default defineTool({
  name: "get_about",
  title: "About Youth Rise Network",
  description: "Return the mission, tagline, and overview of Youth Rise Network (YRN).",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({ content: [{ type: "text", text: ABOUT }] }),
});
