// <define:__ROUTES__>
var define_ROUTES_default = {
  version: 1,
  include: [
    "/*"
  ],
  exclude: [
    "/",
    "/_astro/*",
    "/favicon.svg",
    "/fonts/dm-sans-v17-latin-regular.woff2",
    "/fonts/dosis-v34-latin-regular.woff2",
    "/fonts/inter-v20-latin-regular.woff2",
    "/fonts/lato-v25-latin-regular.woff2",
    "/fonts/montserrat-v31-latin-regular.woff2",
    "/fonts/nunito-v32-latin-regular.woff2",
    "/fonts/open-sans-v44-latin-regular.woff2",
    "/fonts/oswald-v57-latin-regular.woff2",
    "/fonts/poppins-v24-latin-regular.woff2",
    "/fonts/pt-sans-v18-latin-regular.woff2",
    "/fonts/raleway-v37-latin-regular.woff2",
    "/fonts/roboto-v50-latin-regular.woff2",
    "/fonts/rubik-v31-latin-regular.woff2",
    "/fonts/ubuntu-v21-latin-regular.woff2",
    "/fonts/work-sans-v24-latin-regular.woff2",
    "/images/plumbing-gallery-1.jpg",
    "/images/plumbing-gallery-2.jpg",
    "/images/plumbing-gallery-3.jpg",
    "/images/plumbing-gallery-4.jpg",
    "/images/plumbing-gallery-5.jpg",
    "/images/plumbing-gallery-6.jpg",
    "/images/plumbing-gallery-7.jpg",
    "/images/plumbing-gallery-8.jpg",
    "/images/plumbing-hero.jpg",
    "/images/plumbing-logo-fixed.svg",
    "/images/plumbing-logo.png",
    "/images/plumbing-services.jpg",
    "/images/plumbing-team.jpg",
    "/about",
    "/contact"
  ]
};

// ../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/pages-dev-pipeline.ts
import worker from "C:\\Users\\Admin\\Desktop\\wazibiz code\\.wrangler\\tmp\\pages-EJGvFX\\bundledWorker-0.4818164787142831.mjs";
import { isRoutingRuleMatch } from "C:\\Users\\Admin\\AppData\\Local\\npm-cache\\_npx\\32026684e21afda6\\node_modules\\wrangler\\templates\\pages-dev-util.ts";
export * from "C:\\Users\\Admin\\Desktop\\wazibiz code\\.wrangler\\tmp\\pages-EJGvFX\\bundledWorker-0.4818164787142831.mjs";
var routes = define_ROUTES_default;
var pages_dev_pipeline_default = {
  fetch(request, env, context) {
    const { pathname } = new URL(request.url);
    for (const exclude of routes.exclude) {
      if (isRoutingRuleMatch(pathname, exclude)) {
        return env.ASSETS.fetch(request);
      }
    }
    for (const include of routes.include) {
      if (isRoutingRuleMatch(pathname, include)) {
        const workerAsHandler = worker;
        if (workerAsHandler.fetch === void 0) {
          throw new TypeError("Entry point missing `fetch` handler");
        }
        return workerAsHandler.fetch(request, env, context);
      }
    }
    return env.ASSETS.fetch(request);
  }
};
export {
  pages_dev_pipeline_default as default
};
//# sourceMappingURL=s4c7lxdp43e.js.map
