// Server functions for the admin appointments panel.
// Every one starts with requireStaff() (full session: password + 2FA).
// Anything that changes data also calls assertSameOrigin() (CSRF defense).
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { isBot } from "@/lib/anti-bot.server";
import { patientSchema, phoneSchema } from "@/lib/clinic";
import { assertSameOrigin, requireStaff } from "@/lib/admin-session.server";
import {
  adminLookups,
  adminSlots,
  appointmentsOnDay,
  calendarSummary,
  cancelAppointment,
  confirmAppointment,
  createStaffAppointment,
  historyForPhone,
  upcomingPending,
} from "@/lib/admin-appointments.server";

export const getAdminLookups = createServerFn({ method: "POST" }).handler(
  async () => {
    await requireStaff();
    return adminLookups();
  },
);

export const adminGetSlots = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      service: z.string().uuid(),
      therapist: z.string().uuid().optional(),
    }),
  )
  .handler(async ({ data }) => {
    await requireStaff();
    return adminSlots(data.service, data.therapist);
  });

export const adminDayAppointments = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }),
  )
  .handler(async ({ data }) => {
    await requireStaff();
    return appointmentsOnDay(data.date);
  });

export const adminCalendarSummary = createServerFn({ method: "POST" }).handler(
  async () => {
    await requireStaff();
    return calendarSummary();
  },
);

export const adminPendingAppointments = createServerFn({
  method: "POST",
}).handler(async () => {
  await requireStaff();
  return upcomingPending();
});

export const adminPatientHistory = createServerFn({ method: "POST" })
  .inputValidator(z.object({ phone: phoneSchema }))
  .handler(async ({ data }) => {
    await requireStaff();
    if (isBot("admin-history", "", 60)) return [];
    return historyForPhone(data.phone);
  });

export const adminCreateAppointment = createServerFn({ method: "POST" })
  .inputValidator(
    patientSchema.extend({
      service: z.string().uuid(),
      therapist: z.string().uuid(),
      startsAt: z.string().datetime(),
      source: z.enum(["walk_in", "phone"]),
    }),
  )
  .handler(async ({ data }) => {
    assertSameOrigin();
    const staff = await requireStaff();
    const r = await createStaffAppointment(staff.userId, {
      service: data.service,
      therapist: data.therapist,
      startsAt: data.startsAt,
      name: data.name,
      phone: data.phone,
      visitType: data.visitType,
      source: data.source,
      note: data.note,
    });
    if ("error" in r) return { error: r.error as string | null, reference: "" };
    return { error: null as string | null, reference: r.reference };
  });

export const adminConfirmAppointment = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data }) => {
    assertSameOrigin();
    const staff = await requireStaff();
    return confirmAppointment(staff.userId, data.id);
  });

export const adminCancelAppointment = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().uuid(),
      reason: z.string().trim().max(300).default(""),
    }),
  )
  .handler(async ({ data }) => {
    assertSameOrigin();
    const staff = await requireStaff();
    return cancelAppointment(staff.userId, data.id, data.reason);
  });
