import type { SupabaseClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

// All database access goes through this file, on the server only, using the
// secret (service role) key. The browser never talks to Supabase directly.
const db = () => supabaseAdmin as unknown as SupabaseClient;

const seed: [string, string, string][] = [
  [
    "pediatric",
    "کاردرمانی کودکان",
    "همراهی با کودک در مسیر رشد مهارت‌های حرکتی، حسی و فعالیت‌های روزمره.",
  ],
  [
    "physical",
    "کاردرمانی جسمی",
    "کمک به بهبود حرکت و افزایش استقلال در فعالیت‌های روزمره.",
  ],
  [
    "neurological",
    "توان‌بخشی نورولوژیک",
    "برنامه‌های فردمحور برای چالش‌های عملکردی ناشی از آسیب‌های عصبی.",
  ],
  ["hand", "کاردرمانی دست", "ارزیابی و توان‌بخشی مهارت‌های ظریف و عملکرد دست."],
  [
    "cognitive",
    "توان‌بخشی شناختی",
    "توجه به حافظه، تمرکز و مهارت‌های حل مسئله در زندگی روزمره.",
  ],
  [
    "mental-health",
    "کاردرمانی روان",
    "کمک به ایجاد روال روزانه و مشارکت معنادار در زندگی.",
  ],
  [
    "elderly",
    "توان‌بخشی سالمندان",
    "حمایت از استقلال، ایمنی و مشارکت در فعالیت‌های روزمره.",
  ],
];
export const services = seed.map(([slug, title, description], i) => ({
  id: slug,
  slug,
  title,
  description,
  body: "",
  duration_minutes: 45,
  image_url: "",
  published: true,
  sort_order: i + 1,
}));

type Therapist = {
  id: string;
  full_name: string;
  title: string;
  biography: string;
  qualifications: string;
  image_url: string;
  active: boolean;
};
type Content = {
  id: string;
  kind: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  category: string;
  image_url: string;
  published: boolean;
  reviewed: boolean;
  consent_confirmed: boolean;
  created_at: string;
};
type Data = {
  settings: { key: string; value: Record<string, string> }[];
  therapists: Therapist[];
  content: Content[];
};

const genericError = "ثبت درخواست ممکن نشد. لطفاً کمی بعد دوباره تلاش کنید.";

// Messages raised by our own SQL functions (code P0001) are written for
// visitors. Anything else is logged and hidden, so no database details leak.
function friendlyError(e: { code?: string; message: string }): string {
  if (e.code === "P0001") return e.message;
  console.error("[db]", e.code, e.message);
  return genericError;
}

// Only public data is selected. Never use select("*") here: therapists has a
// user_id column that must not reach the browser.
export async function readData(): Promise<Data> {
  const c = db();
  const [therapists, content, settings] = await Promise.all([
    c
      .from("therapists")
      .select(
        "id, full_name, title, biography, qualifications, image_url, active",
      )
      .eq("active", true),
    c
      .from("content")
      .select(
        "id, kind, slug, title, summary, body, category, image_url, published, reviewed, consent_confirmed, created_at",
      )
      .eq("published", true),
    c
      .from("clinic_settings")
      .select("key, value")
      .in("key", ["contact", "booking", "homepage"]),
  ]);
  for (const r of [therapists, content, settings]) if (r.error) throw r.error;
  return {
    therapists: therapists.data as Therapist[],
    content: content.data as Content[],
    settings: settings.data as Data["settings"],
  };
}

const serviceIds = new Map<string, string>();
async function serviceUuid(slug: string): Promise<string | null> {
  const cached = serviceIds.get(slug);
  if (cached) return cached;
  const { data, error } = await db()
    .from("services")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  serviceIds.set(slug, data.id as string);
  return data.id as string;
}

export async function findSlots(serviceSlug: string, therapistId?: string) {
  const service = await serviceUuid(serviceSlug);
  if (!service) return [];
  const { data, error } = await db().rpc("available_slots", {
    p_service: service,
    p_therapist: therapistId ?? null,
  });
  if (error) throw error;
  return (
    data as {
      therapist_id: string;
      therapist_name: string;
      starts_at: string;
      ends_at: string;
    }[]
  ).map((s) => ({
    therapist_id: s.therapist_id,
    therapist_name: s.therapist_name,
    starts_at: new Date(s.starts_at).toISOString(),
    ends_at: new Date(s.ends_at).toISOString(),
  }));
}

export async function createAppointment(i: {
  service: string;
  therapist: string;
  startsAt: string;
  name: string;
  phone: string;
  visitType: "child" | "adult";
  note: string;
}): Promise<{ reference: string } | { error: string }> {
  const service = await serviceUuid(i.service);
  if (!service) return { error: genericError };
  const { data, error } = await db().rpc("request_appointment", {
    p_service: service,
    p_therapist: i.therapist,
    p_starts_at: i.startsAt,
    p_name: i.name,
    p_phone: i.phone,
    p_visit_type: i.visitType,
    p_note: i.note,
  });
  if (error) return { error: friendlyError(error) };
  return { reference: data as string };
}

export async function createContactMessage(m: {
  name: string;
  phone: string;
  subject: string;
  message: string;
}): Promise<{ error: string | null }> {
  const { error } = await db().rpc("submit_contact", {
    p_name: m.name,
    p_phone: m.phone,
    p_subject: m.subject,
    p_message: m.message,
  });
  return { error: error ? friendlyError(error) : null };
}

// One-time use: returns false if this captcha solution was already used.
export async function consumeCaptcha(id: string): Promise<boolean> {
  const { data, error } = await db().rpc("consume_captcha", { p_id: id });
  if (error) {
    console.error("[db]", error.code, error.message);
    return false;
  }
  return data === true;
}
