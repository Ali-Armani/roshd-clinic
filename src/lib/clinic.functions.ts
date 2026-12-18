import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { patientSchema, phoneSchema } from "@/lib/clinic";
import {
  services,
  readData,
  updatePrivate,
  findSlots,
} from "@/lib/local-db.server";
import { isBot } from "@/lib/anti-bot.server";

const honeypot = z.string().max(200).default("");
const blocked = "ثبت درخواست ممکن نشد. لطفاً کمی بعد دوباره تلاش کنید.";

export const getPublicClinic = createServerFn({ method: "GET" }).handler(
  async () => {
    const d = await readData();
    return {
      services,
      therapists: d.therapists.filter((t) => t.active),
      content: d.content.filter(
        (c) =>
          c.published &&
          (c.kind !== "article" || c.reviewed) &&
          (!["testimonial", "gallery"].includes(c.kind) || c.consent_confirmed),
      ),
      settings: d.settings,
    };
  },
);

export const getSlots = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      service: z.string().max(50),
      therapist: z.string().max(50).optional(),
    }),
  )
  .handler(({ data }) => findSlots(data.service, data.therapist));

export const requestAppointment = createServerFn({ method: "POST" })
  .inputValidator(
    patientSchema.extend({
      service: z.string().max(50),
      therapist: z.string().max(50),
      startsAt: z.string().max(40),
      website: honeypot,
    }),
  )
  .handler(async ({ data }) => {
    if (isBot("booking", data.website)) return { error: blocked };
    return updatePrivate(async (db) => {
      if (
        db.appointments.filter(
          (a) =>
            a["phone"] === data.phone &&
            Date.parse(a["created_at"]!) > Date.now() - 86400000,
        ).length >= 3
      )
        return { error: "برای پیگیری درخواست‌ها با پذیرش تماس بگیرید." };
      const slot = (await findSlots(data.service, data.therapist)).find(
        (s) => s.starts_at === data.startsAt,
      );
      if (!slot)
        return {
          error: "این نوبت دیگر در دسترس نیست. لطفاً زمان دیگری انتخاب کنید.",
        };
      const reference =
        "R-" +
        crypto.randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase();
      db.appointments.push({
        reference,
        patient_name: data.name,
        phone: data.phone,
        visit_type: data.visitType,
        note: data.note,
        service_id: data.service,
        therapist_id: data.therapist,
        starts_at: slot.starts_at,
        ends_at: slot.ends_at,
        status: "pending",
        created_at: new Date().toISOString(),
      });
      return { reference };
    });
  });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().trim().min(2).max(100),
      phone: phoneSchema,
      subject: z.string().trim().min(2).max(150),
      message: z.string().trim().min(5).max(2000),
      website: honeypot,
    }),
  )
  .handler(async ({ data }) => {
    const { website, ...message } = data;
    if (isBot("contact", website)) return { error: blocked };
    return updatePrivate((db) => {
      if (
        db.messages.filter(
          (m) =>
            m["phone"] === data.phone &&
            Date.parse(m["created_at"]!) > Date.now() - 3600000,
        ).length >= 3
      )
        return { error: "لطفاً کمی بعد دوباره تلاش کنید." };
      db.messages.push({ ...message, created_at: new Date().toISOString() });
      return { error: null };
    });
  });
