// Server-only database access for the admin appointments panel.
// Every function here must only be called after requireStaff().
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type {
  AdminAppointment,
  AdminDaySummary,
  AdminLookups,
  AdminSlot,
} from "@/lib/admin-types";
import { shiftDayKey, tehranKey, todayKey } from "@/lib/calendar";

// The generated Database type does not know our newer columns.
const db = () => supabaseAdmin as unknown as SupabaseClient;

const COLUMNS =
  "id, reference, patient_name, phone, visit_type, status, starts_at, ends_at, service_id, therapist_id, source, public_note, cancel_reason";

type Row = {
  id: string;
  reference: string;
  patient_name: string;
  phone: string;
  visit_type: string;
  status: string;
  starts_at: string;
  ends_at: string;
  service_id: string;
  therapist_id: string;
  source: string | null;
  public_note: string | null;
  cancel_reason: string | null;
};

async function decorate(rows: Row[]): Promise<AdminAppointment[]> {
  const c = db();
  const [s, t] = await Promise.all([
    c.from("services").select("id, title"),
    c.from("therapists").select("id, full_name"),
  ]);
  if (s.error) throw s.error;
  if (t.error) throw t.error;
  const services = new Map(
    ((s.data ?? []) as { id: string; title: string }[]).map((x) => [
      x.id,
      x.title,
    ]),
  );
  const therapists = new Map(
    ((t.data ?? []) as { id: string; full_name: string }[]).map((x) => [
      x.id,
      x.full_name,
    ]),
  );
  return rows.map((r) => ({
    id: r.id,
    reference: r.reference,
    patient_name: r.patient_name,
    phone: r.phone,
    visit_type: r.visit_type,
    status: r.status,
    starts_at: new Date(r.starts_at).toISOString(),
    ends_at: new Date(r.ends_at).toISOString(),
    service_title: services.get(r.service_id) ?? "",
    therapist_name: therapists.get(r.therapist_id) ?? "",
    source: r.source ?? "online",
    public_note: r.public_note ?? "",
    cancel_reason: r.cancel_reason ?? "",
  }));
}

// Iran has no daylight saving time (since 2022), so the offset is a fixed +03:30.
function tehranDayRange(dateKey: string): { from: string; to: string } {
  const start = new Date(`${dateKey}T00:00:00+03:30`);
  if (Number.isNaN(start.getTime())) throw new Error("Invalid date");
  return {
    from: start.toISOString(),
    to: new Date(start.getTime() + 86_400_000).toISOString(),
  };
}

export async function appointmentsOnDay(
  dateKey: string,
): Promise<AdminAppointment[]> {
  const { from, to } = tehranDayRange(dateKey);
  const { data, error } = await db()
    .from("appointments")
    .select(COLUMNS)
    .gte("starts_at", from)
    .lt("starts_at", to)
    .order("starts_at", { ascending: true });
  if (error) throw error;
  return decorate((data ?? []) as Row[]);
}

// Online requests waiting for the secretary (all upcoming dates).
export async function upcomingPending(): Promise<AdminAppointment[]> {
  const { data, error } = await db()
    .from("appointments")
    .select(COLUMNS)
    .eq("status", "pending")
    .gt("ends_at", new Date().toISOString())
    .order("starts_at", { ascending: true })
    .limit(100);
  if (error) throw error;
  return decorate((data ?? []) as Row[]);
}

export async function historyForPhone(
  phone: string,
): Promise<AdminAppointment[]> {
  const { data, error } = await db()
    .from("appointments")
    .select(COLUMNS)
    .eq("phone", phone)
    .order("starts_at", { ascending: false })
    .limit(10);
  if (error) throw error;
  return decorate((data ?? []) as Row[]);
}

// Services that at least one active therapist offers, and those therapists.
export async function adminLookups(): Promise<AdminLookups> {
  const c = db();
  const [s, t, l] = await Promise.all([
    c
      .from("services")
      .select("id, title, duration_minutes, sort_order")
      .eq("published", true)
      .order("sort_order", { ascending: true }),
    c.from("therapists").select("id, full_name").eq("active", true),
    c.from("therapist_services").select("therapist_id, service_id"),
  ]);
  if (s.error) throw s.error;
  if (t.error) throw t.error;
  if (l.error) throw l.error;
  const therapists = (t.data ?? []) as { id: string; full_name: string }[];
  const active = new Set(therapists.map((x) => x.id));
  const links = (l.data ?? []) as { therapist_id: string; service_id: string }[];
  const services = (
    (s.data ?? []) as { id: string; title: string; duration_minutes: number }[]
  )
    .map((sv) => ({
      id: sv.id,
      title: sv.title,
      duration_minutes: sv.duration_minutes,
      therapistIds: links
        .filter((x) => x.service_id === sv.id && active.has(x.therapist_id))
        .map((x) => x.therapist_id),
    }))
    .filter((sv) => sv.therapistIds.length > 0);
  return { services, therapists };
}

// Free times, from the same database function the public booking page uses:
// it already skips working-hour gaps, breaks, closures, past times and taken times.
export async function adminSlots(
  service: string,
  therapist?: string,
): Promise<AdminSlot[]> {
  const { data, error } = await db().rpc("available_slots", {
    p_service: service,
    p_therapist: therapist ?? null,
  });
  if (error) throw error;
  return (data as AdminSlot[]).map((s) => ({
    therapist_id: s.therapist_id,
    therapist_name: s.therapist_name,
    starts_at: new Date(s.starts_at).toISOString(),
    ends_at: new Date(s.ends_at).toISOString(),
  }));
}

// Our own database messages are Persian; anything else gets a generic message.
function friendly(error: { message?: string }): string {
  const text = error.message ?? "";
  return /[\u0600-\u06FF]/.test(text)
    ? text
    : "عملیات ممکن نشد. دوباره تلاش کنید.";
}

export async function createStaffAppointment(
  actor: string,
  i: {
    service: string;
    therapist: string;
    startsAt: string;
    name: string;
    phone: string;
    visitType: "child" | "adult";
    source: "walk_in" | "phone";
    note: string;
  },
): Promise<{ reference: string } | { error: string }> {
  const { data, error } = await db().rpc("admin_create_appointment", {
    p_actor: actor,
    p_service: i.service,
    p_therapist: i.therapist,
    p_starts_at: i.startsAt,
    p_name: i.name,
    p_phone: i.phone,
    p_visit_type: i.visitType,
    p_source: i.source,
    p_note: i.note,
  });
  if (error) return { error: friendly(error) };
  return { reference: data as string };
}

export async function confirmAppointment(
  actor: string,
  id: string,
): Promise<{ error: string | null }> {
  const { error } = await db().rpc("admin_confirm_appointment", {
    p_actor: actor,
    p_id: id,
  });
  return { error: error ? friendly(error) : null };
}

export async function cancelAppointment(
  actor: string,
  id: string,
  reason: string,
): Promise<{ error: string | null }> {
  const { error } = await db().rpc("admin_cancel_appointment", {
    p_actor: actor,
    p_id: id,
    p_reason: reason,
  });
  return { error: error ? friendly(error) : null };
}

// For the appointments calendar: for each day from 7 days ago to 30 days ahead,
// how many appointments exist (cancelled ones are not counted) and whether any
// time can still be booked (for any service).
export async function calendarSummary(): Promise<AdminDaySummary[]> {
  const today = todayKey();
  const { from } = tehranDayRange(shiftDayKey(today, -7));
  const { to } = tehranDayRange(shiftDayKey(today, 30));
  const [rows, lookups] = await Promise.all([
    db()
      .from("appointments")
      .select("starts_at")
      .gte("starts_at", from)
      .lt("starts_at", to)
      .neq("status", "cancelled"),
    adminLookups(),
  ]);
  if (rows.error) throw rows.error;
  const counts = new Map<string, number>();
  for (const r of (rows.data ?? []) as { starts_at: string }[]) {
    const key = tehranKey(r.starts_at);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const freeDays = new Set<string>();
  const lists = await Promise.all(lookups.services.map((sv) => adminSlots(sv.id)));
  for (const list of lists) {
    for (const slot of list) freeDays.add(tehranKey(slot.starts_at));
  }
  return Array.from({ length: 38 }, (_, i) => {
    const date = shiftDayKey(today, i - 7);
    return { date, count: counts.get(date) ?? 0, free: freeDays.has(date) };
  });
}
