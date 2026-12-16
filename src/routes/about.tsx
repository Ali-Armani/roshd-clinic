import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, AppointmentBand } from "@/components/clinic/clinic-shell";
import { pageHead } from "@/lib/clinic";
import room from "@/assets/therapy-room.jpg";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "درباره کلینیک",
      "آشنایی با رویکرد فردمحور کلینیک رشد در کاردرمانی و توان‌بخشی.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageHeader
        title="درباره کلینیک"
        description="کلینیک رشد با مدیریت محمدامین کر، با هدف ارتقای استقلال، مشارکت و کیفیت زندگی مراجعان فعالیت می‌کند."
      />
      <section className="section">
        <div className="container intro-grid">
          <div className="intro-copy">
            <span className="section-kicker">مأموریت ما</span>
            <h2>همراهی تخصصی، متناسب با نیاز هر فرد</h2>
            <p>
              در کلینیک رشد، توان‌بخشی با شناخت توانایی‌ها، چالش‌ها و اهداف هر
              مراجع آغاز می‌شود. برنامه درمانی پس از ارزیابی و با مشارکت مراجع و
              خانواده طراحی می‌شود.
            </p>
            <div className="check-list">
              {[
                "ارزیابی تخصصی و جامع",
                "برنامه درمانی فردمحور",
                "همراهی خانواده",
                "رویکرد مبتنی بر شواهد",
                "محیط مناسب و ایمن",
                "توجه به کیفیت زندگی",
              ].map((x) => (
                <span key={x}>
                  <Check />
                  {x}
                </span>
              ))}
            </div>
            <Button asChild>
              <Link to="/services">
                آشنایی با خدمات
                <ArrowLeft />
              </Link>
            </Button>
          </div>
          <div className="relative">
            <img src={room} alt="تصویر توضیحی از اتاق کاردرمانی" />
            <span className="image-caption">تصویر توضیحی</span>
          </div>
        </div>
      </section>
      <AppointmentBand />
    </>
  );
}
