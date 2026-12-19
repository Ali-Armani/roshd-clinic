import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CalendarDays,
  ArrowLeft,
  ShieldCheck,
  HeartHandshake,
  UserRoundCheck,
  Sprout,
  Check,
  Stethoscope,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPublicClinic } from "@/lib/clinic.functions";
import { pageHead } from "@/lib/clinic";
import {
  ServiceGrid,
  TherapistGrid,
  ArticleGrid,
  AllServicesLink,
} from "@/components/clinic/public-content";
import { AppointmentBand } from "@/components/clinic/clinic-shell";
import care from "@/assets/clinic-care.webp";
import room from "@/assets/therapy-room.jpg";
export const Route = createFileRoute("/")({
  loader: () => getPublicClinic(),
  head: () =>
    pageHead(
      "کاردرمانی و توان‌بخشی تخصصی",
      "کلینیک رشد؛ همراه شما در مسیر رشد، استقلال و کیفیت زندگی. آشنایی با خدمات کاردرمانی و درخواست نوبت آنلاین.",
      care,
    ),
  component: Home,
});
function Home() {
  const data = Route.useLoaderData();
  const values = [
    {
      icon: Stethoscope,
      title: "ارزیابی تخصصی و جامع",
      text: "شناخت دقیق نیازها و توانایی‌ها",
    },
    {
      icon: UserRoundCheck,
      title: "برنامه درمانی فردمحور",
      text: "متناسب با شرایط هر فرد",
    },
    {
      icon: HeartHandshake,
      title: "همراهی با شما و خانواده",
      text: "در تمام مسیر توان‌بخشی",
    },
    {
      icon: ShieldCheck,
      title: "محیطی امن و آرام",
      text: "با توجه به آسایش مراجعان",
    },
  ];
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={care}
          alt="تصویر توضیحی از همراهی درمانگر با کودک در تمرین مهارت‌های ظریف"
          fetchPriority="high"
        />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow">کلینیک رشد، همراه مسیر توانایی شما</div>
            <h1>
              هر قدم به سوی توانایی،
              <br />
              <span>یک شروع تازه است</span>
            </h1>
            <p>
              در کلینیک رشد، با همراهی تیم تخصصی کاردرمانی و توان‌بخشی، برای
              بهبود عملکرد، افزایش استقلال و ارتقای کیفیت زندگی شما تلاش
              می‌کنیم.
            </p>
            <div className="hero-buttons">
              <Button size="lg" asChild>
                <Link to="/booking">
                  <CalendarDays />
                  رزرو نوبت آنلاین
                  <ArrowLeft />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/services">
                  آشنایی با خدمات ما
                  <ArrowLeft />
                </Link>
              </Button>
            </div>
            <div className="hero-reassurance">
              <span>
                <ShieldCheck size={15} />
                مراقبت فردمحور و تخصصی
              </span>
              <span>
                <HeartHandshake size={15} />
                همراه کودک، بزرگسال و سالمند
              </span>
            </div>
          </div>
        </div>
        <span className="image-caption">
          تصویر توضیحی؛ نمای واقعی کلینیک نیست
        </span>
      </section>
      <section className="values-strip">
        <div className="container values-inner">
          {values.map((v) => (
            <div className="value" key={v.title}>
              <span className="value-icon">
                <v.icon size={22} />
              </span>
              <div>
                <strong>{v.title}</strong>
                <p>{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-kicker">خدمات تخصصی کلینیک رشد</span>
              <h2>برای هر نیاز، یک مسیر رشد</h2>
              <p>مراقبتی متناسب با نیازهای شما، در هر مرحله از زندگی</p>
            </div>
            <AllServicesLink />
          </div>
          <ServiceGrid services={data.services} limit={4} />
        </div>
      </section>
      <section className="section intro-band">
        <div className="container intro-grid">
          <div className="intro-copy">
            <span className="section-kicker">درباره کلینیک رشد</span>
            <h2>با هم، به سوی استقلال بیشتر</h2>
            <p>
              به کلینیک رشد خوش آمدید. باور داریم هر فرد مسیر منحصربه‌فردی برای
              رشد و توانایی دارد. با ارزیابی دقیق، برنامه‌ریزی فردمحور و همراهی
              خانواده، برای مشارکت بهتر شما در فعالیت‌های روزمره تلاش می‌کنیم.
            </p>
            <div className="check-list">
              {[
                "رویکرد علمی و مبتنی بر شواهد",
                "توجه به کیفیت زندگی",
                "همراهی خانواده در درمان",
                "احترام به نیازهای هر فرد",
              ].map((t) => (
                <span key={t}>
                  <Check />
                  {t}
                </span>
              ))}
            </div>
            <Button variant="outline" asChild>
              <Link to="/about">
                بیشتر با ما آشنا شوید
                <ArrowLeft />
              </Link>
            </Button>
          </div>
          <div className="relative">
            <img
              src={room}
              alt="تصویر توضیحی از فضای مناسب کاردرمانی کودکان"
              loading="lazy"
            />
            <span className="image-caption">تصویر توضیحی</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-kicker">همراهان مسیر توان‌بخشی</span>
              <h2>تیم درمانی کلینیک رشد</h2>
            </div>
            <Button variant="link" asChild>
              <Link to="/therapists">
                آشنایی با تیم درمانی
                <ArrowLeft />
              </Link>
            </Button>
          </div>
          <TherapistGrid therapists={data.therapists} />
        </div>
      </section>
      <AppointmentBand />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-kicker">آگاهی، اولین قدم رشد</span>
              <h2>مطالب آموزشی و تازه‌ها</h2>
            </div>
            <Button variant="link" asChild>
              <Link to="/articles">
                همه مقالات
                <ArrowLeft />
              </Link>
            </Button>
          </div>
          <ArticleGrid
            articles={data.content
              .filter((c) => c.kind === "article")
              .slice(0, 3)}
          />
        </div>
      </section>
    </>
  );
}
