import { n as object, r as string, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clinic-zrZL-Tq-.js
var faNumber = (value) =>
  String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)] ?? d);
var normalizeDigits = (value) =>
  value
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
var phoneSchema = string()
  .transform(normalizeDigits)
  .pipe(string().regex(/^09\d{9}$/, "شماره همراه معتبر وارد کنید."));
var patientSchema = object({
  name: string().trim().min(3, "نام و نام خانوادگی را وارد کنید.").max(100),
  phone: phoneSchema,
  visitType: _enum(["child", "adult"]),
  note: string().max(500, "توضیحات باید حداکثر ۵۰۰ نویسه باشد."),
});
var persianDate = (date) =>
  new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "long",
    timeZone: "Asia/Tehran",
  }).format(new Date(date));
var persianTime = (date) =>
  new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Tehran",
  }).format(new Date(date));
var dateKey = (date) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(date));
var serviceDescriptions = {
  pediatric: {
    title: "کاردرمانی کودکان",
    intro:
      "کاردرمانی کودکان بر مشارکت کودک در بازی، یادگیری و فعالیت‌های روزمره تمرکز دارد. برنامه توان‌بخشی بر اساس ارزیابی و نیازهای هر کودک طراحی می‌شود.",
    benefits: [
      "تأخیر در رشد مهارت‌های حرکتی",
      "دشواری‌های پردازش حسی و هماهنگی",
      "چالش‌های عملکردی همراه با اوتیسم و بیش‌فعالی",
      "مهارت‌های بازی و مراقبت از خود",
    ],
    goals: [
      "تقویت مهارت‌های حرکتی ظریف و درشت",
      "مشارکت بیشتر در بازی و یادگیری",
      "تسهیل فعالیت‌های روزمره کودک",
    ],
  },
  physical: {
    title: "کاردرمانی جسمی",
    intro:
      "کاردرمانی جسمی به بهبود عملکرد فرد در فعالیت‌های ضروری و معنادار روزمره کمک می‌کند. اهداف با توجه به شرایط و اولویت‌های فرد تعیین می‌شوند.",
    benefits: [
      "ضعف عضلانی و محدودیت حرکتی",
      "دشواری در حرکت و جابه‌جایی",
      "نیاز به توان‌بخشی اندام فوقانی",
    ],
    goals: [
      "بهبود دامنه حرکتی و عملکرد",
      "افزایش استقلال در فعالیت‌های روزمره",
      "آموزش راهکارهای تطبیقی",
    ],
  },
  neurological: {
    title: "توان‌بخشی نورولوژیک",
    intro:
      "توان‌بخشی نورولوژیک با رویکرد فردمحور به چالش‌های عملکردی ناشی از آسیب‌ها و بیماری‌های عصبی می‌پردازد.",
    benefits: [
      "چالش‌های عملکردی پس از سکته مغزی",
      "آسیب مغزی و نخاعی",
      "اختلالات عصبی با تأثیر بر عملکرد روزمره",
    ],
    goals: [
      "تمرین مهارت‌های حرکتی و شناختی",
      "تسهیل فعالیت‌های روزمره",
      "حمایت از مشارکت و استقلال",
    ],
  },
  hand: {
    title: "کاردرمانی دست",
    intro:
      "در کاردرمانی دست، عملکرد دست و انگشتان در فعالیت‌های روزمره ارزیابی می‌شود و تمرین‌ها متناسب با وضعیت فرد و توصیه‌های پزشکی تنظیم می‌شوند.",
    benefits: [
      "آسیب‌های تاندون و عصب",
      "محدودیت عملکرد پس از شکستگی",
      "کاهش قدرت گرفتن و مهارت‌های ظریف",
    ],
    goals: [
      "بهبود حرکت و عملکرد دست",
      "تقویت مهارت‌های ظریف",
      "بازگشت تدریجی به فعالیت‌های معنادار",
    ],
  },
  cognitive: {
    title: "توان‌بخشی شناختی",
    intro:
      "توان‌بخشی شناختی بر استفاده از مهارت‌های توجه، حافظه و برنامه‌ریزی در زندگی روزمره تمرکز دارد.",
    benefits: [
      "دشواری در توجه و تمرکز",
      "چالش‌های حافظه و برنامه‌ریزی",
      "مشکلات حل مسئله در فعالیت‌های روزانه",
    ],
    goals: [
      "توسعه راهکارهای جبرانی",
      "تمرین مهارت‌های شناختی کاربردی",
      "افزایش استقلال عملکردی",
    ],
  },
  "mental-health": {
    title: "کاردرمانی روان",
    intro:
      "کاردرمانی در سلامت روان به فرد کمک می‌کند فعالیت‌های معنادار، روال روزانه و مشارکت اجتماعی را متناسب با نیازهای خود توسعه دهد.",
    benefits: [
      "دشواری در ایجاد روال روزانه",
      "کاهش مشارکت اجتماعی",
      "چالش در انجام فعالیت‌های زندگی",
    ],
    goals: [
      "توسعه مهارت‌های زندگی",
      "مشارکت در فعالیت‌های معنادار",
      "تعادل در فعالیت و استراحت",
    ],
  },
  elderly: {
    title: "توان‌بخشی سالمندان",
    intro:
      "توان‌بخشی سالمندان با احترام به اولویت‌های فرد، بر استقلال، ایمنی و مشارکت در زندگی روزمره تمرکز می‌کند.",
    benefits: [
      "دشواری در جابه‌جایی و مراقبت از خود",
      "نیاز به تجهیزات کمکی",
      "نیاز به سازگارسازی محیط زندگی",
    ],
    goals: [
      "حفظ استقلال و مشارکت",
      "آموزش راهکارهای کاهش خطر سقوط",
      "سازگارسازی فعالیت‌ها و محیط",
    ],
  },
};
var statusLabels = {
  pending: "در انتظار تأیید",
  confirmed: "تأییدشده",
  cancelled: "لغوشده",
  completed: "انجام‌شده",
  rescheduled: "تغییر زمان",
};
function pageHead(title, description, image) {
  return {
    meta: [
      { title: `${title} | کلینیک رشد` },
      {
        name: "description",
        content: description,
      },
      {
        property: "og:title",
        content: `${title} | کلینیک رشد`,
      },
      {
        property: "og:description",
        content: description,
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      ...(image
        ? [
            {
              property: "og:image",
              content: image,
            },
            {
              name: "twitter:image",
              content: image,
            },
          ]
        : []),
    ],
  };
}
//#endregion
export {
  persianDate as a,
  serviceDescriptions as c,
  patientSchema as i,
  statusLabels as l,
  faNumber as n,
  persianTime as o,
  pageHead as r,
  phoneSchema as s,
  dateKey as t,
};
