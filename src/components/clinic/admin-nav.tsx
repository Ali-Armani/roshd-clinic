import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { adminLogout } from "@/lib/admin-auth.functions";

const base = "rounded-md border px-3 py-2 text-sm";
const active = `${base} bg-primary text-primary-foreground`;

// Menu shown on every admin page.
export function AdminNav() {
  const [busy, setBusy] = useState(false);

  async function logout() {
    setBusy(true);
    await adminLogout().catch(() => undefined);
    window.location.assign("/admin/login");
  }

  return (
    <nav
      aria-label="پنل مدیریت"
      className="container flex flex-wrap items-center gap-2 py-3"
    >
      <Link
        to="/admin"
        activeOptions={{ exact: true }}
        className={base}
        activeProps={{ className: active }}
      >
        نوبت‌ها
      </Link>
      <Link
        to="/admin/new"
        className={base}
        activeProps={{ className: active }}
      >
        ثبت نوبت جدید
      </Link>
      <Link
        to="/admin/closures"
        className={base}
        activeProps={{ className: active }}
      >
        تعطیلی‌ها
      </Link>
      <Link
        to="/admin/account"
        className={base}
        activeProps={{ className: active }}
      >
        حساب من
      </Link>
      <Button
        variant="outline"
        size="sm"
        onClick={logout}
        disabled={busy}
        className="ms-auto"
      >
        خروج
      </Button>
    </nav>
  );
}
