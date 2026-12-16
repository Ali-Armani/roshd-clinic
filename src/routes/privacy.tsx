import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { pageHead } from "@/lib/clinic";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead("حریم خصوصی", "نحوه حفاظت کلینیک رشد از اطلاعات مراجعان."),
  component: () => (
    <>
      <PageHeader title="حریم خصوصی" />
      <section className="section">
        <div className="container prose">
          <p>
            کلینیک رشد فقط اطلاعات لازم برای پیگیری درخواست نوبت را دریافت
            می‌کند. لطفاً اطلاعات پزشکی حساس را در فرم‌های عمومی وارد نکنید.
          </p>
          <p>
            دسترسی به اطلاعات مراجعان فقط برای کارکنان مجاز و متناسب با نقش
            آن‌ها فراهم است. متن نهایی سیاست حریم خصوصی باید پیش از انتشار با
            الزامات قانونی محل فعالیت کلینیک بررسی شود.
          </p>
        </div>
      </section>
    </>
  ),
});
