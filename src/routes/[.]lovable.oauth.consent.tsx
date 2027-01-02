import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

function oauthRedirectTarget(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  if ("redirect_url" in data && typeof data.redirect_url === "string") return data.redirect_url;
  if ("redirect_to" in data && typeof data.redirect_to === "string") return data.redirect_to;
  return null;
}

function authorizationClientName(data: unknown): string {
  if (!data || typeof data !== "object" || !("client" in data)) return "this agent";
  const client = data.client;
  if (!client || typeof client !== "object" || !("name" in client)) return "this agent";
  return typeof client.name === "string" ? client.name : "this agent";
}

export const Route = createFileRoute("/.lovable/oauth/consent")({
  validateSearch: (search: Record<string, unknown>) => ({
    authorization_id:
      typeof search["authorization_id"] === "string" ? search["authorization_id"] : "",
  }),
  head: () => ({
    meta: [
      { title: "Authorize connection — Rise Together" },
      {
        name: "description",
        content: "Review and authorize an external agent connection to Rise Together.",
      },
      { property: "og:title", content: "Authorize connection — Rise Together" },
      {
        property: "og:description",
        content: "Review and authorize an external agent connection to Rise Together.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ConsentPage,
  errorComponent: ({ error }) => (
    <main className="flex min-h-screen items-center justify-center bg-warm px-4 py-12 text-ink">
      <section className="w-full max-w-md rounded-2xl border border-ground/15 bg-white p-6 shadow-xl">
        <h1 className="text-2xl font-bold text-ground">Connection could not be loaded</h1>
        <p className="mt-3 text-sm leading-6 text-ink/70">
          {error instanceof Error ? error.message : "The authorization request is invalid or expired."}
        </p>
      </section>
    </main>
  ),
});

function ConsentPage() {
  const { authorization_id } = Route.useSearch();
  const [details, setDetails] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const clientName = authorizationClientName(details);

  useEffect(() => {
    let active = true;

    async function loadAuthorization() {
      if (!authorization_id) {
        setLoadError("Missing authorization_id");
        setLoading(false);
        return;
      }

      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (!active) return;
      if (sessionError) {
        setLoadError(sessionError.message);
        setLoading(false);
        return;
      }
      if (!sessionData.session) {
        const next = window.location.pathname + window.location.search;
        window.location.replace(`/login?next=${encodeURIComponent(next)}`);
        return;
      }

      const { data, error } = await supabase.auth.oauth.getAuthorizationDetails(authorization_id);
      if (!active) return;
      if (error) {
        setLoadError(error.message);
        setLoading(false);
        return;
      }

      const immediate = oauthRedirectTarget(data);
      if (immediate && (!data || !("client" in data))) {
        window.location.href = immediate;
        return;
      }
      if (!data || !("client" in data)) {
        setLoadError("Authorization details are incomplete.");
        setLoading(false);
        return;
      }

      setDetails(data);
      setLoading(false);
    }

    void loadAuthorization();
    return () => {
      active = false;
    };
  }, [authorization_id]);

  async function decide(approve: boolean) {
    setBusy(true);
    setError(null);
    const { data, error } = approve
      ? await supabase.auth.oauth.approveAuthorization(authorization_id)
      : await supabase.auth.oauth.denyAuthorization(authorization_id);
    if (error) {
      setBusy(false);
      setError(error.message);
      return;
    }
    const target = oauthRedirectTarget(data);
    if (!target) {
      setBusy(false);
      setError("The authorization server did not return a redirect address.");
      return;
    }
    window.location.href = target;
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-warm px-4 py-12 text-ink">
        <p className="text-sm font-semibold text-ground">Loading connection…</p>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-warm px-4 py-12 text-ink">
        <section className="w-full max-w-md rounded-2xl border border-ground/15 bg-white p-6 shadow-xl">
          <h1 className="text-2xl font-bold text-ground">Connection could not be loaded</h1>
          <p className="mt-3 text-sm leading-6 text-ink/70">{loadError}</p>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-warm px-4 py-12 text-ink">
      <section className="w-full max-w-lg rounded-2xl border border-ground/15 bg-white p-6 shadow-xl sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-ground">Rise Together</p>
        <h1 className="mt-3 text-3xl font-bold text-ground">Connect {clientName}</h1>
        <p className="mt-4 text-sm leading-6 text-ink/75">
          This lets {clientName} call Rise Together&apos;s enabled MCP tools as you. It does not
          bypass the app&apos;s permissions or backend policies.
        </p>
        <div className="mt-6 rounded-xl bg-warm p-4 text-sm leading-6 text-ink/75">
          <p className="font-semibold text-ground">Requested access</p>
          <p className="mt-1">Use the organisation information tools through your signed-in account.</p>
        </div>

        {error && (
          <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">
            {error}
          </p>
        )}

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => void decide(false)}
            className="h-11"
          >
            Cancel connection
          </Button>
          <Button
            type="button"
            disabled={busy}
            onClick={() => void decide(true)}
            className="h-11 bg-ground text-warm hover:bg-ground-soft"
          >
            {busy ? "Working…" : "Approve connection"}
          </Button>
        </div>
      </section>
    </main>
  );
}
