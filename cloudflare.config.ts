import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

const cache = await createWorkersCacheConfig();

export default defineConfig(() => ({
  worker: defineWorker({
    ...cache,
    name: "bazaarghost",
    entrypoint: "worker/entry.ts",
    // preview. is a retired address; worker/entry.ts redirects it to the apex.
    domains: [
      "bazaarghost.stream",
      "www.bazaarghost.stream",
      "preview.bazaarghost.stream",
    ],
    workersDev: false,
    observability: {
      enabled: true,
      headSamplingRate: 1,
      redactQueryString: true,
      issues: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.1 },
    },
    compatibilityDate: "2026-10-17",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      VINEXT_KV_CACHE: bindings.kv(),
      REPORTS: bindings.kv(),
      REPORT_LIMITER: bindings.rateLimit({
        namespace: "1001",
        simple: { limit: 5, period: 60 },
      }),
      FLAGS: bindings.flagship({
        id: "836d1b9e-a6e4-4db8-b342-cd991811e839",
      }),
      BACKEND: bindings.worker({
        // The live backend keeps the name it was created with; renaming it means moving its data.
        worker: process.env.BACKEND_WORKER ?? "bazaarghost-validation",
        dev: { remote: process.env.BACKEND_REMOTE === "true" },
      }),
    },
  }),
}));
