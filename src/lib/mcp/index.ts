import { auth, defineMcp } from "@lovable.dev/mcp-js";
import getAbout from "./tools/get-about";
import getProgrammes from "./tools/get-programmes";
import getPillars from "./tools/get-pillars";
import getContact from "./tools/get-contact";

const projectRef = import.meta.env["VITE_SUPABASE_PROJECT_ID"] ?? "project-ref-unset";

export default defineMcp({
  name: "rise-together",
  title: "Rise Together",
  version: "0.1.0",
  instructions:
    "Public information tools for Youth Rise Network (YRN), a youth-led civic organisation. Use these to answer questions about YRN's mission, pillars, programmes, and public contact details.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [getAbout, getProgrammes, getPillars, getContact],
});
