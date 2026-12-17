import { n as object, r as string } from "../_libs/zod.mjs";
import { i as patientSchema, s as phoneSchema } from "./clinic-zrZL-Tq-.mjs";
import {
  a as TSS_SERVER_FUNCTION,
  l as createServerFn,
} from "./createServerFn-yTfeHp1H.mjs";
import processModule from "node:process";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
//#region node_modules/.nitro/vite/services/ssr/assets/clinic.functions-DWNfGuD4.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true,
  });
};
var file = (name) => join(processModule.cwd(), "data", name);
var services = [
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
].map(([slug, title, description], i) => ({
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
var readData = async () =>
  JSON.parse(await readFile(file("clinic.json"), "utf8"));
async function readPrivate() {
  try {
    return JSON.parse(await readFile(file("private.json"), "utf8"));
  } catch (e) {
    if (e.code === "ENOENT")
      return {
        appointments: [],
        messages: [],
      };
    throw e;
  }
}
var queue = Promise.resolve();
function updatePrivate(change) {
  const run = queue.then(async () => {
    const db = await readPrivate();
    const result = await change(db);
    await writeFile(file("private.json"), JSON.stringify(db, null, 2));
    return result;
  });
  queue = run.catch(() => {});
  return run;
}
async function findSlots(serviceId, therapistId) {
  const [data, db] = [await readData(), await readPrivate()];
  const service = services.find((s) => s.id === serviceId);
  if (!service) return [];
  const length = service.duration_minutes * 6e4;
  const slots = [];
  const tehranNow = Date.now() + 126e5;
  for (let i = 0; i <= 30; i++) {
    const day = new Date(tehranNow + i * 864e5);
    const date = day.toISOString().slice(0, 10);
    for (const w of data.working_hours.filter(
      (w) => w.weekday === day.getUTCDay(),
    )) {
      const t = data.therapists.find(
        (t) => t.id === w.therapist_id && t.active,
      );
      if (!t || (therapistId && t.id !== therapistId)) continue;
      if (
        !data.therapist_services.some(
          (x) => x.therapist_id === t.id && x.service_id === serviceId,
        )
      )
        continue;
      const end = Date.parse(`${date}T${w.end_time}:00+03:30`);
      for (
        let s = Date.parse(`${date}T${w.start_time}:00+03:30`);
        s + length <= end;
        s += length
      ) {
        const taken = db.appointments.some(
          (a) =>
            a["therapist_id"] === t.id &&
            Date.parse(a["starts_at"]) < s + length &&
            Date.parse(a["ends_at"]) > s,
        );
        if (s > Date.now() && !taken)
          slots.push({
            therapist_id: t.id,
            therapist_name: t.full_name,
            starts_at: new Date(s).toISOString(),
            ends_at: new Date(s + length).toISOString(),
          });
      }
    }
  }
  return slots.sort((a, b) => a.starts_at.localeCompare(b.starts_at));
}
var getPublicClinic_createServerFn_handler = createServerRpc(
  {
    id: "9d95c4e82ea31c43297c77d2547894c3354dd89ed6a21b1fb9fcfee96b38b688",
    name: "getPublicClinic",
    filename: "src/lib/clinic.functions.ts",
  },
  (opts) => getPublicClinic.__executeServer(opts),
);
var getPublicClinic = createServerFn({ method: "GET" }).handler(
  getPublicClinic_createServerFn_handler,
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
var getSlots_createServerFn_handler = createServerRpc(
  {
    id: "5fb3c24fda6ca9bd2d1a58fca7b8148922b76c101347a713d35c8265eef69c05",
    name: "getSlots",
    filename: "src/lib/clinic.functions.ts",
  },
  (opts) => getSlots.__executeServer(opts),
);
var getSlots = createServerFn({ method: "POST" })
  .inputValidator(
    object({
      service: string().max(50),
      therapist: string().max(50).optional(),
    }),
  )
  .handler(getSlots_createServerFn_handler, ({ data }) =>
    findSlots(data.service, data.therapist),
  );
var requestAppointment_createServerFn_handler = createServerRpc(
  {
    id: "8415b7de9f483254f3b464436f22aa64a17ff793f006d671f417717de92d9bd9",
    name: "requestAppointment",
    filename: "src/lib/clinic.functions.ts",
  },
  (opts) => requestAppointment.__executeServer(opts),
);
var requestAppointment = createServerFn({ method: "POST" })
  .inputValidator(
    patientSchema.extend({
      service: string().max(50),
      therapist: string().max(50),
      startsAt: string().max(40),
    }),
  )
  .handler(requestAppointment_createServerFn_handler, ({ data }) =>
    updatePrivate(async (db) => {
      if (
        db.appointments.filter(
          (a) =>
            a["phone"] === data.phone &&
            Date.parse(a["created_at"]) > Date.now() - 864e5,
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
        created_at: /* @__PURE__ */ new Date().toISOString(),
      });
      return { reference };
    }),
  );
var submitContact_createServerFn_handler = createServerRpc(
  {
    id: "bbaae8c85509236351f95ac414667bd53a4e906009eb060eb2641f85528895d1",
    name: "submitContact",
    filename: "src/lib/clinic.functions.ts",
  },
  (opts) => submitContact.__executeServer(opts),
);
var submitContact = createServerFn({ method: "POST" })
  .inputValidator(
    object({
      name: string().trim().min(2).max(100),
      phone: phoneSchema,
      subject: string().trim().min(2).max(150),
      message: string().trim().min(5).max(2e3),
    }),
  )
  .handler(submitContact_createServerFn_handler, ({ data }) =>
    updatePrivate((db) => {
      if (
        db.messages.filter(
          (m) =>
            m["phone"] === data.phone &&
            Date.parse(m["created_at"]) > Date.now() - 36e5,
        ).length >= 3
      )
        return { error: "لطفاً کمی بعد دوباره تلاش کنید." };
      db.messages.push({
        ...data,
        created_at: /* @__PURE__ */ new Date().toISOString(),
      });
      return { error: null };
    }),
  );
//#endregion
export {
  getPublicClinic_createServerFn_handler,
  getSlots_createServerFn_handler,
  requestAppointment_createServerFn_handler,
  submitContact_createServerFn_handler,
};
