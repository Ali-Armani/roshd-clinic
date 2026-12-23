// Server functions for closures. Every one starts with requireStaff()
// (full session: password + 2FA). Changes also call assertSameOrigin() (CSRF defense).
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertSameOrigin, requireStaff } from "@/lib/admin-session.server";
import { closureRange } from "@/lib/admin-closure-shared";
import type { AdminAppointment } from "@/lib/admin-types";
import {
  conflictingAppointments,
  createClosure,
  deleteClosure,
  upcomingClosures,
} from "@/lib/admin-closures.server";

const dayKey = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const timeKey = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
const common = z.object({
  therapist: z.string().uuid().nullable(),
  reason: z.string().trim().max(200).default(""),
});
const closureSchema = z.discriminatedUnion("mode", [
  common.extend({ mode: z.literal("days"), from: dayKey, to: dayKey }),
  common.extend({
    mode: z.literal("hours"),
    day: dayKey,
    start: timeKey,
    end: timeKey,
  }),
]);

export const getAdminClosures = createServerFn({ method: "POST" }).handler(
  async () => {
    await requireStaff();
    return upcomingClosures();
  },
);

// Shows the appointments that the planned closure would overlap (nothing is saved).
export const adminClosurePreview = createServerFn({ method: "POST" })
  .inputValidator(closureSchema)
  .handler(async ({ data }) => {
    await requireStaff();
    const range = closureRange(data);
    if ("error" in range) {
      return {
        error: range.error as string | null,
        conflicts: [] as AdminAppointment[],
      };
    }
    const conflicts = await conflictingAppointments(
      range.startsAt,
      range.endsAt,
      data.therapist,
    );
    return { error: null as string | null, conflicts };
  });

export const adminCreateClosure = createServerFn({ method: "POST" })
  .inputValidator(closureSchema)
  .handler(async ({ data }) => {
    assertSameOrigin();
    const staff = await requireStaff();
    const range = closureRange(data);
    if ("error" in range) return { error: range.error as string | null };
    return createClosure(staff.userId, {
      therapist: data.therapist,
      startsAt: range.startsAt,
      endsAt: range.endsAt,
      reason: data.reason,
    });
  });

export const adminDeleteClosure = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data }) => {
    assertSameOrigin();
    const staff = await requireStaff();
    return deleteClosure(staff.userId, data.id);
  });
