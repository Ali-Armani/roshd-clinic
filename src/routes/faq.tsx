import { createFileRoute } from "@tanstack/react-router";
import { getPublicClinic } from "@/lib/clinic.functions";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { pageHead } from "@/lib/clinic";
const defaults = [
  [
    "کاردرمانی چیست؟",
    "کاردرمانی به افراد کمک می‌کند در فعالیت‌های روزمره، یادگیری، کار، بازی و مراقبت از خود مشارکت بیشتری داشته باشند.",
  ],
  [
    "چه افرادی به کاردرمانی نیاز دارند؟",
    "کودکان، بزرگسالان و سالمندانی که در انجام فعالیت‌های روزمره با دشواری روبه‌رو هستند ممکن است از ارزیابی کاردرمانی بهره‌مند شوند.",
  ],
  [
    "تفاوت کاردرمانی و فیزیوتراپی چیست؟",
    "کاردرمانی بر توانایی فرد در انجام فعالیت‌های معنادار و روزمره تمرکز دارد. نیاز هر فرد پس از ارزیابی مشخص می‌شود.",
  ],
  [
    "اولین جلسه کاردرمانی چگونه انجام می‌شود؟",
    "در جلسه نخست، نیازها، توانایی‌ها و اهداف مراجع بررسی می‌شود.",
  ],
  [
    "چگونه می‌توان نوبت رزرو کرد؟",
    "از بخش رزرو نوبت آنلاین، خدمت و زمان خالی را انتخاب کنید. درخواست پس از بررسی پذیرش تأیید می‌شود.",
  ],
  [
    "چگونه می‌توان نوبت را تغییر داد؟",
    "برای تغییر نوبت با پذیرش کلینیک تماس بگیرید یا از حساب کاربری خود درخواست لغو ثبت کنید.",
  ],
  [
    "هزینه خدمات چگونه محاسبه می‌شود؟",
    "اطلاعات هزینه‌ها پس از تأیید کلینیک اعلام می‌شود.",
  ],
];
export const Route = createFileRoute("/faq")({
  loader: () => getPublicClinic(),
  head: () =>
    pageHead(
      "سؤالات متداول",
      "پاسخ پرسش‌های رایج درباره کاردرمانی و رزرو نوبت در کلینیک رشد.",
    ),
  component: Page,
  errorComponent: () => <div className="loading">دریافت پرسش‌ها ممکن نشد.</div>,
  notFoundComponent: () => <div className="loading">صفحه یافت نشد.</div>,
});
function Page() {
  const items = Route.useLoaderData().content.filter((c) => c.kind === "faq");
  const list = items.length
    ? items.map((i) => [i.title, i.body] as const)
    : defaults;
  return (
    <>
      <PageHeader title="سؤالات متداول" />
      <section className="section">
        <div className="container prose">
          {list.map(([q, a]) => (
            <details className="faq-item" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
