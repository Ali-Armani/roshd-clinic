import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import clinicData from "../../data/clinic.json";

const file = (name: string) => join(process.cwd(), "data", name);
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
  therapist_services: { therapist_id: string; service_id: string }[];
  working_hours: {
    therapist_id: string;
    weekday: number;
    start_time: string;
    end_time: string;
  }[];
  content: Content[];
};
// Imported (not read from disk) so the bundler includes it in the serverless build.
export const readData = async (): Promise<Data> => clinicData as unknown as Data;

type Row = Record<string, string>;
type Private = { appointments: Row[]; messages: Row[] };
export async function readPrivate(): Promise<Private> {
  try {
    return JSON.parse(await readFile(file("private.json"), "utf8"));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT")
      return { appointments: [], messages: [] };
    throw e;
  }
}
// Serialises writes so two requests cannot overwrite each other.
let queue: Promise<unknown> = Promise.resolve();
export function updatePrivate<T>(
  change: (db: Private) => T | Promise<T>,
): Promise<T> {
  const run = queue.then(async () => {
    const db = await readPrivate();
    const result = await change(db);
    await writeFile(file("private.json"), JSON.stringify(db, null, 2));
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

export async function findSlots(serviceId: string, therapistId?: string) {
  const [data, db] = [await readData(), await readPrivate()];
  const service = services.find((s) => s.id === serviceId);
  if (!service) return [];
  const length = service.duration_minutes * 60000;
  const slots: {
    therapist_id: string;
    therapist_name: string;
    starts_at: string;
    ends_at: string;
  }[] = [];
  const tehranNow = Date.now() + 3.5 * 3600000; // Iran has no DST
  for (let i = 0; i <= 30; i++) {
    const day = new Date(tehranNow + i * 86400000);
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
            Date.parse(a["starts_at"]!) < s + length &&
            Date.parse(a["ends_at"]!) > s,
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
