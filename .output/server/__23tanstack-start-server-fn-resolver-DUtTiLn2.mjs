//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-DUtTiLn2.js
var manifest = {
  "5fb3c24fda6ca9bd2d1a58fca7b8148922b76c101347a713d35c8265eef69c05": {
    functionName: "getSlots_createServerFn_handler",
    importer: () => import("./_ssr/clinic.functions-DWNfGuD4.mjs"),
  },
  "8415b7de9f483254f3b464436f22aa64a17ff793f006d671f417717de92d9bd9": {
    functionName: "requestAppointment_createServerFn_handler",
    importer: () => import("./_ssr/clinic.functions-DWNfGuD4.mjs"),
  },
  "9d95c4e82ea31c43297c77d2547894c3354dd89ed6a21b1fb9fcfee96b38b688": {
    functionName: "getPublicClinic_createServerFn_handler",
    importer: () => import("./_ssr/clinic.functions-DWNfGuD4.mjs"),
  },
  bbaae8c85509236351f95ac414667bd53a4e906009eb060eb2641f85528895d1: {
    functionName: "submitContact_createServerFn_handler",
    importer: () => import("./_ssr/clinic.functions-DWNfGuD4.mjs"),
  },
};
async function getServerFnById(id, access) {
  const serverFnInfo = manifest[id];
  if (!serverFnInfo)
    throw new Error("Server function info not found for " + id);
  const fnModule = (serverFnInfo.module ??= await serverFnInfo.importer());
  if (!fnModule)
    throw new Error("Server function module not resolved for " + id);
  const action = fnModule[serverFnInfo.functionName];
  if (!action)
    throw new Error(
      "Server function module export not resolved for serverFn ID: " + id,
    );
  return action;
}
//#endregion
export { getServerFnById as t };
