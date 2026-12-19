import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { patientSchema, phoneSchema } from "@/lib/clinic";
import {
  services,
  readData,
  findSlots,
  createAppointment,
  createContactMessage,
} from "@/lib/clinic-db.server";
import { isBot } from "@/lib/anti-bot.server";
import { newChallenge, verifyCaptcha } from "@/lib/captcha.server";

const honeypot = z.string().max(200).default("");
const captchaProof = z.string().min(20).max(4000);
const captchaRejected =
  "بررسی امنیتی ناموفق بود. صفحه را تازه کنید و دوباره تلاش کنید.";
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

export const getCaptchaChallenge = createServerFn({ method: "POST" }).handler(
  async () => {
    if (isBot("challenge", "", 30)) throw new Error("Too many requests");
    return newChallenge();
  },
);

export const getSlots = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      service: z.string().max(50),
      therapist: z.string().uuid().optional(),
    }),
  )
  .handler(async ({ data }) => {
    if (isBot("slots", "", 60)) return [];
    return findSlots(data.service, data.therapist);
  });

export const requestAppointment = createServerFn({ method: "POST" })
  .inputValidator(
    patientSchema.extend({
      service: z.string().max(50),
      therapist: z.string().uuid(),
      startsAt: z.string().datetime(),
      website: honeypot,
      captcha: captchaProof,
    }),
  )
  .handler(async ({ data }) => {
    if (isBot("booking", data.website)) return { error: blocked };
    if (!(await verifyCaptcha(data.captcha))) return { error: captchaRejected };
    return createAppointment({
      service: data.service,
      therapist: data.therapist,
      startsAt: data.startsAt,
      name: data.name,
      phone: data.phone,
      visitType: data.visitType,
      note: data.note,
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
      captcha: captchaProof,
    }),
  )
  .handler(async ({ data }) => {
    const { website, captcha, ...message } = data;
    if (isBot("contact", website)) return { error: blocked };
    if (!(await verifyCaptcha(captcha))) return { error: captchaRejected };
    return createContactMessage(message);
  });
