import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

/**
 * /events is now a layout for individual event pages (/events/:id).
 * The former events listing has moved to "Our Initiatives" (/initiatives), which separates
 * flagship platforms, programmes, institutional engagements and announcements.
 */
export const Route = createFileRoute("/events")({
  beforeLoad: ({ location }) => {
    if (location.pathname === "/events" || location.pathname === "/events/") {
      throw redirect({ to: "/initiatives", statusCode: 301 });
    }
  },
  component: Outlet,
});
