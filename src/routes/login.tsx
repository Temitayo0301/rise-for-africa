import { createFileRoute } from "@tanstack/react-router";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { oauthReturnPath } from "@/lib/oauth-return-path";

const OAUTH_RETURN_KEY = "yrn.oauth.return";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>) => ({
    next: oauthReturnPath(search["next"]),
  }),
  head: () => ({
    meta: [
      { title: "Sign in — Rise Together" },
      {
        name: "description",
        content: "Sign in to authorize an external agent to use Rise Together's MCP tools.",
      },
      { property: "og:title", content: "Sign in — Rise Together" },
      {
        property: "og:description",
        content: "Sign in to authorize an external agent to use Rise Together's MCP tools.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LoginPage,
});

function GoogleMark() {
  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function LoginPage() {
  const { next } = Route.useSearch();
  const [busy, setBusy] = useState<"google" | "lovable" | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (!active || !data.session) return;
      const destination = oauthReturnPath(sessionStorage.getItem(OAUTH_RETURN_KEY) ?? next);
      sessionStorage.removeItem(OAUTH_RETURN_KEY);
      window.location.replace(destination);
    });
    return () => {
      active = false;
    };
  }, [next]);

  async function signIn(provider: "google" | "lovable") {
    setBusy(provider);
    setError(null);
    sessionStorage.setItem(OAUTH_RETURN_KEY, next);

    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: new URL("/login", window.location.origin).href,
    });

    if (result.error) {
      setBusy(null);
      setError(result.error.message);
      return;
    }
    if (result.redirected) return;

    const destination = oauthReturnPath(sessionStorage.getItem(OAUTH_RETURN_KEY) ?? next);
    sessionStorage.removeItem(OAUTH_RETURN_KEY);
    window.location.assign(destination);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-warm px-4 py-12 text-ink">
      <section className="w-full max-w-md rounded-2xl border border-ground/15 bg-white p-6 shadow-xl sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-ground">Rise Together</p>
        <h1 className="mt-3 text-3xl font-bold text-ground">Connect an agent</h1>
        <p className="mt-3 text-sm leading-6 text-ink/70">
          Sign in to review and authorize the requested MCP connection. You can deny access on the
          next screen.
        </p>

        {error && (
          <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">
            {error}
          </p>
        )}

        <div className="mt-7 space-y-3">
          <Button
            type="button"
            variant="outline"
            disabled={busy !== null}
            onClick={() => void signIn("google")}
            className="h-12 w-full gap-2.5 border-[#747775] bg-white px-3 text-sm font-medium leading-5 text-[#1F1F1F] hover:bg-white/90 [&_svg]:size-[18px]"
          >
            <GoogleMark />
            {busy === "google" ? "Connecting…" : "Continue with Google"}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy !== null}
            onClick={() => void signIn("lovable")}
            className="h-12 w-full gap-2.5 px-3 text-sm font-medium leading-5 [&_svg]:size-[18px]"
          >
            <LovableMark />
            {busy === "lovable" ? "Connecting…" : "Continue with Lovable"}
          </Button>
        </div>
      </section>
    </main>
  );
}
