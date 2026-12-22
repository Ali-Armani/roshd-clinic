// Types shared by the admin server code and the admin pages.
// Kept in a plain file (not *.server.ts) so pages can import them.

export type AdminAppointment = {
  id: string;
  reference: string;
  patient_name: string;
  phone: string;
  visit_type: string;
  status: string;
  starts_at: string;
  ends_at: string;
  service_title: string;
  therapist_name: string;
  source: string;
  public_note: string;
  cancel_reason: string;
};

export type AdminSlot = {
  therapist_id: string;
  therapist_name: string;
  starts_at: string;
  ends_at: string;
};

export type AdminService = {
  id: string;
  title: string;
  duration_minutes: number;
  therapistIds: string[];
};

export type AdminTherapist = { id: string; full_name: string };

export type AdminLookups = {
  services: AdminService[];
  therapists: AdminTherapist[];
};

// One day of the appointments calendar (count excludes cancelled appointments;
// free = at least one bookable time is left on that day).
export type AdminDaySummary = { date: string; count: number; free: boolean };
