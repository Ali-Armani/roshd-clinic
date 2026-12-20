import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getAdminSession } from "@/lib/admin-auth.functions";

// This guard only decides which page to show (UX).
// The real protection is requireStaff() inside every admin server function.
export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async () => {
    const session = await getAdminSession();
    if (session.authenticated) return { roles: session.roles };
    if (session.pendingMfa) throw redirect({ to: "/admin/mfa" });
    throw redirect({ to: "/admin/login" });
  },
  component: () => <Outlet />,
});
