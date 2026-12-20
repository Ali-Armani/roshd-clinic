import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sprout,
  Menu,
  X,
  CalendarDays,
  UserRound,
  HeartHandshake,
  ShieldCheck,
  Phone,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
const navigation = [
  { to: "/", label: "صفحه اصلی" },
  { to: "/about", label: "درباره کلینیک" },
  { to: "/services", label: "خدمات درمانی" },
  { to: "/therapists", label: "تیم درمانی" },
  { to: "/articles", label: "مقالات آموزشی" },
  { to: "/gallery", label: "گالری تصاویر" },
  { to: "/faq", label: "سؤالات متداول" },
  { to: "/contact", label: "تماس با ما" },
] as const;
export function Brand() {
  return (
    <Link to="/" className="brand">
      <span className="brand-mark">
        <Sprout strokeWidth={1.7} />
      </span>
      <span>
        <span className="brand-name">کلینیک رشد</span>
        <span className="brand-sub block">کاردرمانی و توان‌بخشی تخصصی</span>
      </span>
    </Link>
  );
}
export function ClinicHeader() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span className="flex items-center gap-2">
            <HeartHandshake size={14} /> همراه شما در مسیر رشد، استقلال و زندگی
            بهتر
          </span>
          <span className="topbar-extra">مدیریت: محمدامین کر</span>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Brand />
          <nav className="nav" aria-label="منوی اصلی">
            {navigation.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={path === n.to ? "active" : ""}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="account-link"
            >
              <Link to="/admin/login" aria-label="ورود به حساب کاربری">
                <UserRound />
              </Link>
            </Button>
            <Button asChild className="book-link">
              <Link to="/booking">
                <CalendarDays />
                رزرو نوبت آنلاین
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu"
              aria-label="باز کردن منو"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </Button>
          </div>
        </div>
      </header>
      {open && (
        <div className="mobile-drawer" onClick={() => setOpen(false)}>
          <div
            className="drawer-inner"
            role="dialog"
            aria-modal="true"
            aria-label="منوی اصلی"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <Brand />
              <Button
                variant="ghost"
                size="icon"
                aria-label="بستن منو"
                onClick={() => setOpen(false)}
              >
                <X />
              </Button>
            </div>
            {navigation.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
            <Button asChild>
              <Link to="/booking" onClick={() => setOpen(false)}>
                <CalendarDays />
                رزرو نوبت آنلاین
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/admin/login" onClick={() => setOpen(false)}>
                <UserRound />
                حساب کاربری
              </Link>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
export function AppointmentBand() {
  return (
    <section className="appointment-band">
      <div className="container appointment-inner">
        <div>
          <h2>برای شروع مسیر توان‌بخشی آماده‌اید؟</h2>
          <p>
            اولین قدم را با یک ارزیابی تخصصی و برنامه‌ای متناسب با نیازهای خود
            بردارید.
          </p>
        </div>
        <Button variant="secondary" size="lg" asChild>
          <Link to="/booking">
            <CalendarDays />
            درخواست نوبت
            <ArrowLeft />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function ClinicFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand />
            <p className="mt-4">
              در کلینیک رشد، با توجه به نیازهای هر فرد،
              <br />
              همراه شما در مسیر توان‌بخشی و استقلال هستیم.
            </p>
            <p>مدیریت: محمدامین کر</p>
            <span className="flex gap-3 text-primary mt-3">
              <HeartHandshake size={19} />
              <ShieldCheck size={19} />
              <Sprout size={19} />
            </span>
          </div>
          <div>
            <h3>دسترسی سریع</h3>
            <ul>
              {navigation.slice(1, 5).map((n) => (
                <li key={n.to}>
                  <Link to={n.to}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/admin/login">حساب کاربری و مدیریت</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>خدمات توان‌بخشی</h3>
            <ul>
              <li>
                <Link to="/services/$slug" params={{ slug: "pediatric" }}>
                  کاردرمانی کودکان
                </Link>
              </li>
              <li>
                <Link to="/services/$slug" params={{ slug: "physical" }}>
                  کاردرمانی جسمی
                </Link>
              </li>
              <li>
                <Link to="/services/$slug" params={{ slug: "hand" }}>
                  کاردرمانی دست
                </Link>
              </li>
              <li>
                <Link to="/services/$slug" params={{ slug: "elderly" }}>
                  توان‌بخشی سالمندان
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>در ارتباط با ما</h3>
            <p>
              اطلاعات تماس و ساعات کاری
              <br />
              پس از تأیید کلینیک درج می‌شود.
            </p>
            <Link to="/contact" className="flex items-center gap-2">
              <Phone size={14} />
              صفحه تماس با ما
              <ArrowLeft size={13} />
            </Link>
            <Link to="/privacy">حریم خصوصی</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>تمامی حقوق این وب‌سایت متعلق به کلینیک رشد است.</span>
          <span>هر قدم کوچک، فرصتی برای رشد</span>
        </div>
      </div>
    </footer>
  );
}
export function PageHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <section className="page-head">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">صفحه اصلی</Link> / {title}
        </div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
