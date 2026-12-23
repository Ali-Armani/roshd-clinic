// Server-only database access for closures.
// Every function here must only be called after requireStaff().
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { AdminAppointment } from "@/lib/admin-types";
import type { AdminClosure } from "@/lib/admin-closure-shared";

const db = () => supabaseAdmin as unknown as SupabaseClient;

// Our own database messages are Persian; anything else gets a generic message.
function friendly(error: { message?: string }): string {
  const text = error.message ?? "";
  return /[\u0600-\u06FF]/.test(text)
    ? text
    : "عملیات ممکن نشد. دوباره تلاش کنید.";
}

async function therapistNames(): Promise<Map<string, string>> {
  const { data, error } = await db().from("therapists").select("id, full_name");
  if (error) throw error;
  return new Map(
    ((data ?? []) as { id: string; full_name: string }[]).map((t) => [
      t.id,
      t.full_name,
    ]),
  );
}

// Closures that have not ended yet, soonest first.
export async function upcomingClosures(): Promise<AdminClosure[]> {
  const [names, res] = await Promise.all([
    therapistNames(),
    db()
      .from("blocked_times")
      .select("id, therapist_id, starts_at, ends_at, reason")
      .gt("ends_at", new Date().toISOString())
      .order("starts_at", { ascending: true })
      .limit(200),
  ]);
  if (res.error) throw res.error;
  return (
    (res.data ?? []) as {
      id: string;
      therapist_id: string | null;
      starts_at: string;
      ends_at: string;
      reason: string | null;
    }[]
  ).map((c) => ({
    id: c.id,
    therapist_id: c.therapist_id,
    therapist_name: c.therapist_id ? (names.get(c.therapist_id) ?? "") : "",
    starts_at: new Date(c.starts_at).toISOString(),
    ends_at: new Date(c.ends_at).toISOString(),
    reason: c.reason ?? "",
  }));
}

// Appointments that overlap the planned closure (cancelled ones are ignored).
export async function conflictingAppointments(
  startsAt: string,
  endsAt: string,
  therapist: string | null,
): Promise<AdminAppointment[]> {
  const c = db();
  let query = c
    .from("appointments")
    .select(
      "id, reference, patient_name, phone, visit_type, status, starts_at, ends_at, service_id, therapist_id, source, public_note, cancel_reason",
    )
    .neq("status", "cancelled")
    .lt("starts_at", endsAt)
    .gt("ends_at", startsAt)
    .order("starts_at", { ascending: true })
    .limit(100);
  if (therapist) query = query.eq("therapist_id", therapist);
  const [rows, names, services] = await Promise.all([
    query,
    therapistNames(),
    c.from("services").select("id, title"),
  ]);
  if (rows.error) throw rows.error;
  if (services.error) throw services.error;
  const titles = new Map(
    ((services.data ?? []) as { id: string; title: string }[]).map((s) => [
      s.id,
      s.title,
    ]),
  );
  return (
    (rows.data ?? []) as {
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
    }[]
  ).map((r) => ({
    id: r.id,
    reference: r.reference,
    patient_name: r.patient_name,
    phone: r.phone,
    visit_type: r.visit_type,
    status: r.status,
    starts_at: new Date(r.starts_at).toISOString(),
    ends_at: new Date(r.ends_at).toISOString(),
    service_title: titles.get(r.service_id) ?? "",
    therapist_name: names.get(r.therapist_id) ?? "",
    source: r.source ?? "online",
    public_note: r.public_note ?? "",
    cancel_reason: r.cancel_reason ?? "",
  }));
}

export async function createClosure(
  actor: string,
  i: {
    therapist: string | null;
    startsAt: string;
    endsAt: string;
    reason: string;
  },
): Promise<{ error: string | null }> {
  const { error } = await db().rpc("admin_create_closure", {
    p_actor: actor,
    p_therapist: i.therapist,
    p_starts_at: i.startsAt,
    p_ends_at: i.endsAt,
    p_reason: i.reason,
  });
  return { error: error ? friendly(error) : null };
}

export async function deleteClosure(
  actor: string,
  id: string,
): Promise<{ error: string | null }> {
  const { error } = await db().rpc("admin_delete_closure", {
    p_actor: actor,
    p_id: id,
  });
  return { error: error ? friendly(error) : null };
}
