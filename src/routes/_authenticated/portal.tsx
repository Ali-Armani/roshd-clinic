import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { PageHeader } from "@/components/clinic/clinic-shell";
import {
  faNumber,
  persianDate,
  persianTime,
  statusLabels,
  pageHead,
} from "@/lib/clinic";
type T = Database["public"]["Tables"];
type Appointment = T["appointments"]["Row"];
type Service = T["services"]["Row"];
type Therapist = T["therapists"]["Row"];
type Content = T["content"]["Row"];
type Message = T["contact_messages"]["Row"];
const staffRoles = ["owner", "admin", "reception"];
export const Route = createFileRoute("/_authenticated/portal")({
  head: () => ({
    meta: [
      { title: "حساب کاربری | کلینیک رشد" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Portal,
});
function Portal() {
  const navigate = useNavigate();
  const [roles, setRoles] = useState<string[] | null>(null);
  const [userId, setUserId] = useState("");
  const [tab, setTab] = useState("overview");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [content, setContent] = useState<Content[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [filter, setFilter] = useState("all");
  const load = useCallback(async () => {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) return;
    setUserId(u.user.id);
    const r = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", u.user.id);
    const rs = (r.data ?? []).map((x) => x.role);
    setRoles(rs);
    const [a, s, t, c, m] = await Promise.all([
      supabase
        .from("appointments")
        .select("*")
        .order("starts_at", { ascending: false })
        .limit(200),
      supabase.from("services").select("*").order("sort_order"),
      supabase.from("therapists").select("*").order("full_name"),
      supabase
        .from("content")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50),
    ]);
    setAppointments(a.data ?? []);
    setServices(s.data ?? []);
    setTherapists(t.data ?? []);
    setContent(c.data ?? []);
    setMessages(m.data ?? []);
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
  if (!roles) return <p className="loading">در حال بارگذاری...</p>;
  const isStaff = roles.some((r) => staffRoles.includes(r));
  const isManager = roles.some((r) => ["owner", "admin"].includes(r));
  const isEditor = isManager || roles.includes("editor");
  const isTherapist = roles.includes("therapist");
  async function claim() {
    const { data, error } = await supabase.rpc("claim_initial_owner");
    if (error || !data) {
      toast.error("مدیر کل قبلاً تعیین شده است.");
      return;
    }
    toast.success("دسترسی مدیر کل فعال شد.");
    void load();
  }
  async function signOut() {
    await supabase.auth.signOut();
    void navigate({ to: "/" });
  }
  async function setStatus(id: string, status: string) {
    const { error } = await supabase
      .from("appointments")
      .update({ status })
      .eq("id", id);
    if (error) toast.error("تغییر وضعیت ممکن نشد.");
    else {
      toast.success("وضعیت نوبت به‌روزرسانی شد.");
      void load();
    }
  }
  async function cancelOwn(id: string) {
    if (!window.confirm("آیا از لغو این نوبت مطمئن هستید؟")) return;
    const { error } = await supabase.rpc("cancel_own_appointment", {
      p_id: id,
    });
    if (error)
      toast.error("لغو نوبت فقط تا ۲۴ ساعت پیش از زمان آن امکان‌پذیر است.");
    else {
      toast.success("نوبت لغو شد.");
      void load();
    }
  }
  const name = (
    list: { id: string; title?: string; full_name?: string }[],
    id: string,
  ) => {
    const x = list.find((i) => i.id === id);
    return x?.title ?? x?.full_name ?? "—";
  };
  const today = new Date().toDateString();
  const stats = [
    [
      "نوبت‌های امروز",
      appointments.filter((a) => new Date(a.starts_at).toDateString() === today)
        .length,
    ],
    [
      "درخواست‌های در انتظار",
      appointments.filter((a) => a.status === "pending").length,
    ],
    [
      "نوبت‌های تأییدشده",
      appointments.filter((a) => a.status === "confirmed").length,
    ],
    [
      "جلسات انجام‌شده",
      appointments.filter((a) => a.status === "completed").length,
    ],
    ["درمانگران فعال", therapists.filter((t) => t.active).length],
  ] as const;
  const tabs = [
    ["overview", "داشبورد", true],
    ["appointments", "نوبت‌ها", isStaff || isTherapist],
    ["therapists", "درمانگران", isManager],
    ["services", "خدمات", isEditor],
    ["content", "محتوا", isEditor],
    ["messages", "پیام‌ها", isStaff],
    ["settings", "تنظیمات", isManager],
  ] as const;
  const shown = appointments.filter(
    (a) => filter === "all" || a.status === filter,
  );
  return (
    <>
      <PageHeader
        title={isStaff || isEditor ? "پنل مدیریت کلینیک" : "حساب کاربری"}
        description="مدیریت: محمدامین کر"
      />
      <section className="section">
        <div className="container dashboard-layout">
          <nav className="dashboard-nav" aria-label="بخش‌های پنل">
            {tabs
              .filter((t) => t[2])
              .map(([k, l]) => (
                <Button
                  key={k}
                  variant={tab === k ? "default" : "ghost"}
                  onClick={() => setTab(k)}
                >
                  {l}
                </Button>
              ))}
            <Button variant="outline" onClick={() => void signOut()}>
              <LogOut />
              خروج
            </Button>
          </nav>
          <div className="min-w-0">
            {tab === "overview" && (
              <>
                {!isStaff && !isEditor && !isTherapist && (
                  <div className="notice">
                    برای راه‌اندازی اولیه، نخستین مدیر کلینیک می‌تواند دسترسی
                    مدیر کل را فعال کند. این امکان فقط یک‌بار در دسترس است.
                    <br />
                    <Button
                      size="sm"
                      className="mt-3"
                      onClick={() => void claim()}
                    >
                      فعال‌سازی دسترسی مدیر کل
                    </Button>
                  </div>
                )}
                {(isStaff || isTherapist) && (
                  <div className="stats-grid">
                    {stats.map(([l, v]) => (
                      <div className="stat" key={l}>
                        <strong>{faNumber(v)}</strong>
                        <span>{l}</span>
                      </div>
                    ))}
                  </div>
                )}
                <h2 className="mb-4">نوبت‌های من</h2>
                <AppointmentTable
                  rows={appointments.filter(
                    (a) => a.patient_user_id === userId,
                  )}
                  name={name}
                  services={services}
                  therapists={therapists}
                  actions={(a) =>
                    ["pending", "confirmed"].includes(a.status) ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => void cancelOwn(a.id)}
                      >
                        لغو
                      </Button>
                    ) : null
                  }
                />
                <Button className="mt-5" asChild>
                  <Link to="/booking">درخواست نوبت جدید</Link>
                </Button>
              </>
            )}
            {tab === "appointments" && (
              <>
                <div className="flex gap-3 items-center mb-4">
                  <h2>مدیریت نوبت‌ها</h2>
                  <select
                    className="field border rounded-md p-2"
                    aria-label="فیلتر وضعیت"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                  >
                    <option value="all">همه وضعیت‌ها</option>
                    {Object.entries(statusLabels).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
                <AppointmentTable
                  rows={shown}
                  name={name}
                  services={services}
                  therapists={therapists}
                  staff
                  actions={(a) =>
                    isStaff ? (
                      <select
                        aria-label="تغییر وضعیت"
                        value={a.status}
                        onChange={(e) => void setStatus(a.id, e.target.value)}
                      >
                        {Object.entries(statusLabels).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>
                    ) : null
                  }
                />
              </>
            )}
            {tab === "therapists" && (
              <TherapistAdmin
                therapists={therapists}
                services={services}
                reload={load}
              />
            )}
            {tab === "services" && (
              <ServiceAdmin services={services} reload={load} />
            )}
            {tab === "content" && (
              <ContentAdmin content={content} reload={load} />
            )}
            {tab === "messages" && (
              <>
                <h2 className="mb-4">پیام‌های دریافتی</h2>
                {messages.length ? (
                  messages.map((m) => (
                    <div className="faq-item" key={m.id}>
                      <strong>{m.subject}</strong> — {m.name} ·{" "}
                      <span dir="ltr">{m.phone}</span>
                      <p>{m.message}</p>
                    </div>
                  ))
                ) : (
                  <p className="empty">پیامی ثبت نشده است.</p>
                )}
              </>
            )}
            {tab === "settings" && <SettingsAdmin />}
          </div>
        </div>
      </section>
    </>
  );
}
function AppointmentTable({
  rows,
  name,
  services,
  therapists,
  actions,
  staff,
}: {
  rows: Appointment[];
  name: (
    l: { id: string; title?: string; full_name?: string }[],
    id: string,
  ) => string;
  services: Service[];
  therapists: Therapist[];
  actions: (a: Appointment) => React.ReactNode;
  staff?: boolean;
}) {
  if (!rows.length)
    return <p className="empty">نوبتی برای نمایش وجود ندارد.</p>;
  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            <th>کد</th>
            <th>زمان</th>
            <th>خدمت</th>
            <th>درمانگر</th>
            {staff && <th>مراجع</th>}
            <th>وضعیت</th>
            <th>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((a) => (
            <tr key={a.id}>
              <td dir="ltr">{a.reference}</td>
              <td>
                {persianDate(a.starts_at)} {persianTime(a.starts_at)}
              </td>
              <td>{name(services, a.service_id)}</td>
              <td>{name(therapists, a.therapist_id)}</td>
              {staff && (
                <td>
                  {a.patient_name}
                  <br />
                  <span dir="ltr">{a.phone}</span>
                </td>
              )}
              <td>
                <span className="badge">{statusLabels[a.status]}</span>
              </td>
              <td>{actions(a)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function TherapistAdmin({
  therapists,
  services,
  reload,
}: {
  therapists: Therapist[];
  services: Service[];
  reload: () => Promise<void>;
}) {
  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const full_name = String(f.get("full_name")).trim();
    if (full_name.length < 3) {
      toast.error("نام درمانگر را وارد کنید.");
      return;
    }
    const { data, error } = await supabase
      .from("therapists")
      .insert({
        full_name,
        title: String(f.get("title")),
        biography: String(f.get("biography")),
        qualifications: String(f.get("qualifications")),
        active: false,
      })
      .select("id")
      .single();
    if (error) {
      toast.error("ثبت درمانگر ممکن نشد.");
      return;
    }
    const selected = f.getAll("services").map(String);
    if (selected.length)
      await supabase
        .from("therapist_services")
        .insert(
          selected.map((service_id) => ({ therapist_id: data.id, service_id })),
        );
    const days = f.getAll("days").map(Number);
    const start = String(f.get("start"));
    const end = String(f.get("end"));
    if (days.length && start && end)
      await supabase
        .from("working_hours")
        .insert(
          days.map((weekday) => ({
            therapist_id: data.id,
            weekday,
            start_time: start,
            end_time: end,
          })),
        );
    e.currentTarget.reset();
    toast.success("درمانگر ثبت شد. پس از تأیید اطلاعات، او را فعال کنید.");
    void reload();
  }
  async function toggle(t: Therapist) {
    const { error } = await supabase
      .from("therapists")
      .update({ active: !t.active })
      .eq("id", t.id);
    if (error) toast.error("تغییر وضعیت ممکن نشد.");
    else void reload();
  }
  async function remove(t: Therapist) {
    if (!window.confirm("آیا از حذف این درمانگر مطمئن هستید؟")) return;
    const { error } = await supabase.from("therapists").delete().eq("id", t.id);
    if (error)
      toast.error(
        "این درمانگر دارای نوبت است؛ به جای حذف، او را غیرفعال کنید.",
      );
    else void reload();
  }
  const weekdays = [
    "یکشنبه",
    "دوشنبه",
    "سه‌شنبه",
    "چهارشنبه",
    "پنجشنبه",
    "جمعه",
    "شنبه",
  ];
  return (
    <>
      <h2 className="mb-4">درمانگران</h2>
      <div className="table-scroll mb-8">
        <table className="data-table">
          <tbody>
            {therapists.map((t) => (
              <tr key={t.id}>
                <td>{t.full_name}</td>
                <td>{t.title}</td>
                <td>
                  <span className="badge">{t.active ? "فعال" : "غیرفعال"}</span>
                </td>
                <td className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => void toggle(t)}
                  >
                    {t.active ? "غیرفعال‌سازی" : "فعال‌سازی"}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => void remove(t)}
                  >
                    حذف
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form onSubmit={add} className="form-panel form-grid">
        <h3 className="field-full font-bold">افزودن درمانگر</h3>
        <label className="field">
          نام و نام خانوادگی
          <input name="full_name" required />
        </label>
        <label className="field">
          عنوان حرفه‌ای
          <input name="title" />
        </label>
        <label className="field field-full">
          تحصیلات و صلاحیت‌ها (تأییدشده)
          <textarea name="qualifications" />
        </label>
        <label className="field field-full">
          معرفی کوتاه
          <textarea name="biography" />
        </label>
        <fieldset className="field field-full">
          <legend>خدمات</legend>
          <div className="choice-grid">
            {services.map((s) => (
              <label key={s.id} className="flex gap-2">
                <input
                  type="checkbox"
                  name="services"
                  value={s.id}
                  className="min-h-0 w-auto"
                />
                {s.title}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="field field-full">
          <legend>روزهای کاری</legend>
          <div className="choice-grid">
            {weekdays.map((d, i) => (
              <label key={d} className="flex gap-2">
                <input
                  type="checkbox"
                  name="days"
                  value={i}
                  className="min-h-0 w-auto"
                />
                {d}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="field">
          شروع ساعت کاری
          <input type="time" name="start" defaultValue="09:00" />
        </label>
        <label className="field">
          پایان ساعت کاری
          <input type="time" name="end" defaultValue="17:00" />
        </label>
        <Button className="field-full">ثبت درمانگر</Button>
      </form>
    </>
  );
}
function ServiceAdmin({
  services,
  reload,
}: {
  services: Service[];
  reload: () => Promise<void>;
}) {
  async function save(e: FormEvent<HTMLFormElement>, s: Service) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const { error } = await supabase
      .from("services")
      .update({
        title: String(f.get("title")),
        description: String(f.get("description")),
        duration_minutes: Number(f.get("duration")),
        published: f.get("published") === "on",
      })
      .eq("id", s.id);
    if (error) toast.error("ذخیره خدمت ممکن نشد.");
    else {
      toast.success("خدمت ذخیره شد.");
      void reload();
    }
  }
  return (
    <>
      <h2 className="mb-4">خدمات درمانی</h2>
      {services.map((s) => (
        <form
          key={s.id}
          onSubmit={(e) => void save(e, s)}
          className="form-panel form-grid mb-4"
        >
          <label className="field">
            عنوان
            <input name="title" defaultValue={s.title} />
          </label>
          <label className="field">
            مدت جلسه (دقیقه)
            <input
              name="duration"
              type="number"
              min={15}
              max={180}
              defaultValue={s.duration_minutes}
            />
          </label>
          <label className="field field-full">
            توضیح کوتاه
            <textarea name="description" defaultValue={s.description} />
          </label>
          <label className="flex gap-2 text-sm">
            <input
              type="checkbox"
              name="published"
              defaultChecked={s.published}
            />
            منتشرشده
          </label>
          <Button>ذخیره</Button>
        </form>
      ))}
    </>
  );
}
function ContentAdmin({
  content,
  reload,
}: {
  content: Content[];
  reload: () => Promise<void>;
}) {
  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const title = String(f.get("title")).trim();
    if (title.length < 3) {
      toast.error("عنوان را وارد کنید.");
      return;
    }
    const kind = String(f.get("kind"));
    const { error } = await supabase
      .from("content")
      .insert({
        kind,
        title,
        slug: String(f.get("slug")).trim() || crypto.randomUUID(),
        summary: String(f.get("summary")),
        body: String(f.get("body")),
        category: String(f.get("category")),
        image_url: String(f.get("image_url")),
        published: f.get("published") === "on",
        reviewed: f.get("reviewed") === "on",
        consent_confirmed: f.get("consent") === "on",
      });
    if (error) toast.error("ذخیره محتوا ممکن نشد. نامک تکراری نباشد.");
    else {
      e.currentTarget.reset();
      toast.success("محتوا ذخیره شد.");
      void reload();
    }
  }
  async function remove(id: string) {
    if (!window.confirm("آیا از حذف این محتوا مطمئن هستید؟")) return;
    await supabase.from("content").delete().eq("id", id);
    void reload();
  }
  return (
    <>
      <h2 className="mb-4">مدیریت محتوا</h2>
      <div className="table-scroll mb-6">
        <table className="data-table">
          <tbody>
            {content.map((c) => (
              <tr key={c.id}>
                <td>{c.title}</td>
                <td>
                  {
                    (
                      {
                        article: "مقاله",
                        faq: "پرسش متداول",
                        gallery: "گالری",
                        testimonial: "نظر مراجع",
                        page: "صفحه",
                      } as Record<string, string>
                    )[c.kind]
                  }
                </td>
                <td>
                  <span className="badge">
                    {c.published ? "منتشرشده" : "پیش‌نویس"}
                  </span>
                </td>
                <td>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => void remove(c.id)}
                  >
                    حذف
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form onSubmit={add} className="form-panel form-grid">
        <label className="field">
          نوع
          <select name="kind">
            <option value="article">مقاله آموزشی</option>
            <option value="faq">پرسش متداول</option>
            <option value="gallery">تصویر گالری</option>
            <option value="testimonial">نظر مراجع</option>
          </select>
        </label>
        <label className="field">
          عنوان
          <input name="title" />
        </label>
        <label className="field">
          نامک
          <input name="slug" dir="ltr" placeholder="hand-therapy-guide" />
        </label>
        <label className="field">
          دسته‌بندی
          <input name="category" />
        </label>
        <label className="field field-full">
          نشانی تصویر
          <input name="image_url" dir="ltr" />
        </label>
        <label className="field field-full">
          خلاصه یا متن جایگزین تصویر
          <textarea name="summary" />
        </label>
        <label className="field field-full">
          متن کامل یا پاسخ
          <textarea name="body" />
        </label>
        <label className="flex gap-2 text-sm">
          <input type="checkbox" name="published" />
          انتشار
        </label>
        <label className="flex gap-2 text-sm">
          <input type="checkbox" name="reviewed" />
          بررسی تخصصی انجام شده است
        </label>
        <label className="flex gap-2 text-sm field-full">
          <input type="checkbox" name="consent" />
          رضایت آگاهانه برای تصویر یا نظر دریافت شده است
        </label>
        <Button className="field-full">ذخیره محتوا</Button>
      </form>
    </>
  );
}
function SettingsAdmin() {
  const [value, setValue] = useState<Record<string, string>>({});
  useEffect(() => {
    void supabase
      .from("clinic_settings")
      .select("value")
      .eq("key", "contact")
      .maybeSingle()
      .then(({ data }) =>
        setValue((data?.value ?? {}) as Record<string, string>),
      );
  }, []);
  async function save(e: FormEvent) {
    e.preventDefault();
    const { error } = await supabase
      .from("clinic_settings")
      .upsert({ key: "contact", value });
    if (error) toast.error("ذخیره تنظیمات ممکن نشد.");
    else toast.success("اطلاعات تماس ذخیره شد.");
  }
  return (
    <form onSubmit={save} className="form-panel form-grid">
      <h2 className="field-full">اطلاعات تماس کلینیک</h2>
      {[
        ["address", "نشانی"],
        ["phone", "شماره تماس"],
        ["email", "رایانامه"],
        ["hours", "ساعات کاری"],
      ].map(([k, l]) => (
        <label key={k} className="field">
          {l}
          <input
            value={value[k as string] ?? ""}
            onChange={(e) =>
              setValue({ ...value, [k as string]: e.target.value })
            }
          />
        </label>
      ))}
      <Button className="field-full">ذخیره تنظیمات</Button>
    </form>
  );
}
