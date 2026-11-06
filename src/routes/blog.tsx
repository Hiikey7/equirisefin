import { createFileRoute, redirect } from "@tanstack/react-router";

// Former "Insights & Blog" page — now part of Insights & Publications.
export const Route = createFileRoute("/blog")({
  beforeLoad: () => {
    throw redirect({ to: "/insights", statusCode: 301 });
  },
});
