import { n as object, r as string } from "../_libs/zod.mjs";
import { i as patientSchema, s as phoneSchema } from "./clinic-zrZL-Tq-.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-DUtTiLn2.mjs";
import {
  a as TSS_SERVER_FUNCTION,
  l as createServerFn,
} from "./createServerFn-yTfeHp1H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clinic.functions-BFZCWFt1.js
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId, { origin: "server" }))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true,
  });
};
var getPublicClinic = createServerFn({ method: "GET" }).handler(
  createSsrRpc(
    "9d95c4e82ea31c43297c77d2547894c3354dd89ed6a21b1fb9fcfee96b38b688",
  ),
);
var getSlots = createServerFn({ method: "POST" })
  .inputValidator(
    object({
      service: string().max(50),
      therapist: string().max(50).optional(),
    }),
  )
  .handler(
    createSsrRpc(
      "5fb3c24fda6ca9bd2d1a58fca7b8148922b76c101347a713d35c8265eef69c05",
    ),
  );
var requestAppointment = createServerFn({ method: "POST" })
  .inputValidator(
    patientSchema.extend({
      service: string().max(50),
      therapist: string().max(50),
      startsAt: string().max(40),
    }),
  )
  .handler(
    createSsrRpc(
      "8415b7de9f483254f3b464436f22aa64a17ff793f006d671f417717de92d9bd9",
    ),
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
  .handler(
    createSsrRpc(
      "bbaae8c85509236351f95ac414667bd53a4e906009eb060eb2641f85528895d1",
    ),
  );
//#endregion
export {
  submitContact as i,
  getSlots as n,
  requestAppointment as r,
  getPublicClinic as t,
};
