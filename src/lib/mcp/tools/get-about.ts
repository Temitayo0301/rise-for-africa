import { defineTool } from "@lovable.dev/mcp-js";

const ABOUT = `Youth Rise Network (YRN) is a youth-led civic organisation building the generation Africa needs — demanding accountable governance, defending human rights, and driving democratic participation across Nigeria and Africa.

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
