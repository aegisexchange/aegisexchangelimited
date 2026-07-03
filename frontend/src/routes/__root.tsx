import "@fontsource/lora/400.css";
import "@fontsource/lora/500-italic.css";
import "@fontsource-variable/inter-tight";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="eyebrow">404</div>
        <h1 className="mt-4 font-serif text-5xl text-navy">Page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you are looking for has moved or no longer exists.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center rounded-sm bg-navy px-5 py-2.5 text-sm text-bone hover:bg-navy-800"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-3xl text-navy">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-sm bg-navy px-4 py-2 text-sm text-bone hover:bg-navy-800"
          >
            Try again
          </button>
          <a href="/" className="rounded-sm border border-hairline px-4 py-2 text-sm text-navy hover:bg-secondary">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Aegis Financial Recovery — Premium Asset Reclamation" },
      { name: "description", content: "Discreet, results-driven recovery of assets lost to investment fraud, crypto scams, forex and payment fraud. No win, no fee." },
      { name: "author", content: "Aegis Financial Recovery" },
      { property: "og:site_name", content: "Aegis Financial Recovery" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Aegis Financial Recovery — Premium Asset Reclamation" },
      { name: "twitter:title", content: "Aegis Financial Recovery — Premium Asset Reclamation" },
      { property: "og:description", content: "Discreet, results-driven recovery of assets lost to investment fraud, crypto scams, forex and payment fraud. No win, no fee." },
      { name: "twitter:description", content: "Discreet, results-driven recovery of assets lost to investment fraud, crypto scams, forex and payment fraud. No win, no fee." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/8c56279f-8973-4176-9f21-91800558f254" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/8c56279f-8973-4176-9f21-91800558f254" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Aegis Financial Recovery",
          url: "/",
          description: "Specialist asset-recovery firm returning funds to victims of investment fraud, crypto scams, forex and payment fraud.",
          foundingDate: "2015",
          areaServed: "Worldwide",
          sameAs: [],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isApp = pathname.startsWith("/portal") || pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col">
        {!isApp && <Header />}
        <main className="flex-1">
          <Outlet />
        </main>
        {!isApp && <Footer />}
      </div>
    </QueryClientProvider>
  );
}
