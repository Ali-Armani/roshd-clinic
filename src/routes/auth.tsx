import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/clinic";
export const Route = createFileRoute("/auth")({
  head: () =>
    pageHead("ورود به حساب کاربری", "ورود مراجعان و کارکنان کلینیک رشد."),
  component: Auth,
});
function Auth() {
  return (
    <section className="section">
      <div className="auth-panel">
        <h2>ورود به حساب کاربری</h2>
        <p className="text-sm text-muted-foreground leading-8">
          ورود به حساب در نسخه آفلاین فعال نیست.
        </p>
        <Button variant="outline" asChild>
          <Link to="/">بازگشت به صفحه اصلی</Link>
        </Button>
      </div>
    </section>
  );
}
