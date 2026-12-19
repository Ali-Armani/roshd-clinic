import { Link } from "@tanstack/react-router";
import {
  Baby,
  Brain,
  Hand,
  HeartHandshake,
  Accessibility,
  Activity,
  ArrowLeft,
  Users,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPublicClinic } from "@/lib/clinic.functions";
import care from "@/assets/clinic-care.webp";
import hand from "@/assets/hand-therapy.webp";
import room from "@/assets/therapy-room.jpg";
export type ClinicData = Awaited<ReturnType<typeof getPublicClinic>>;
export const serviceIcons = [
  Baby,
  Accessibility,
  Brain,
  Hand,
  Brain,
  HeartHandshake,
  Activity,
];
export function ServiceGrid({
  services,
  limit,
}: {
  services: ClinicData["services"];
  limit?: number;
}) {
  return (
    <div className="service-grid">
      {services.slice(0, limit).map((s, i) => {
        const Icon = serviceIcons[i % serviceIcons.length] ?? Activity;
        return (
          <Link
            className="service-card"
            key={s.id}
            to="/services/$slug"
            params={{ slug: s.slug }}
          >
            <div className="service-visual">
              <img
                src={
                  s.image_url ||
                  (s.slug === "pediatric"
                    ? care
                    : s.slug === "hand" || s.slug === "physical"
                      ? hand
                      : room)
                }
                alt={s.title + "؛ تصویر توضیحی"}
                loading="lazy"
              />
              <span className="service-icon">
                <Icon size={20} />
              </span>
            </div>
            <div className="service-card-body">
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <span className="service-more">
                آشنایی با این خدمت
                <ArrowLeft size={15} />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
export function EmptyState({
  type = "therapist",
}: {
  type?: "therapist" | "article" | "gallery" | "appointment";
}) {
  const Icon = type === "article" ? BookOpen : Users;
  const text = {
    therapist:
      "معرفی اعضای تیم درمانی پس از تأیید اطلاعات حرفه‌ای آن‌ها منتشر می‌شود.",
    article: "مقالات آموزشی پس از بررسی و تأیید تخصصی منتشر می‌شوند.",
    gallery:
      "تصاویر واقعی کلینیک پس از تأیید و دریافت مجوزهای لازم منتشر می‌شوند.",
    appointment: "در حال حاضر نوبتی برای نمایش وجود ندارد.",
  }[type];
  return (
    <div className="empty">
      <Icon />
      <p>{text}</p>
    </div>
  );
}
export function TherapistGrid({
  therapists,
}: {
  therapists: ClinicData["therapists"];
}) {
  return therapists.length ? (
    <div className="service-grid">
      {therapists.map((t) => (
        <Link
          className="service-card"
          key={t.id}
          to="/therapists/$id"
          params={{ id: t.id }}
        >
          {t.image_url && (
            <div className="service-visual">
              <img src={t.image_url} alt={t.full_name} />
            </div>
          )}
          <div className="service-card-body">
            <h3>{t.full_name}</h3>
            <p>{t.title}</p>
            <span className="service-more">
              مشاهده معرفی
              <ArrowLeft size={15} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  ) : (
    <EmptyState />
  );
}
export function ArticleGrid({ articles }: { articles: ClinicData["content"] }) {
  return articles.length ? (
    <div className="service-grid">
      {articles.map((a) => (
        <Link
          className="service-card"
          key={a.id}
          to="/articles/$slug"
          params={{ slug: a.slug }}
        >
          {a.image_url && (
            <div className="service-visual">
              <img src={a.image_url} alt={a.title} loading="lazy" />
            </div>
          )}
          <div className="service-card-body">
            <span className="section-kicker">{a.category}</span>
            <h3>{a.title}</h3>
            <p>{a.summary}</p>
            <span className="service-more">
              مطالعه مقاله
              <ArrowLeft size={15} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  ) : (
    <EmptyState type="article" />
  );
}
export function AllServicesLink() {
  return (
    <Button variant="link" asChild>
      <Link to="/services">
        مشاهده همه خدمات
        <ArrowLeft />
      </Link>
    </Button>
  );
}
