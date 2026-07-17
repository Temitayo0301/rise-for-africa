import { defineTool } from "@lovable.dev/mcp-js";

const CONTACT = {
  handle: "@YouthRiseNetwork",
  platforms: ["Instagram", "X (Twitter)", "TikTok", "YouTube", "LinkedIn", "Facebook"],
  website: "https://rise-for-africa.lovable.app",
};

export default defineTool({
  name: "get_contact",
  title: "Contact & socials",
  description: "Return YRN's public contact handles and website.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(CONTACT, null, 2) }],
    structuredContent: CONTACT,
  }),
});
