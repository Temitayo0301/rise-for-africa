import { defineMcp } from "@lovable.dev/mcp-js";
import getAbout from "./tools/get-about";
import getProgrammes from "./tools/get-programmes";
import getPillars from "./tools/get-pillars";
import getContact from "./tools/get-contact";

export default defineMcp({
  name: "yrn-mcp",
  title: "Youth Rise Network",
  version: "0.1.0",
  instructions:
    "Public information tools for Youth Rise Network (YRN), a youth-led civic organisation. Use these to answer questions about YRN's mission, pillars, programmes, and public contact details.",
  tools: [getAbout, getProgrammes, getPillars, getContact],
});
