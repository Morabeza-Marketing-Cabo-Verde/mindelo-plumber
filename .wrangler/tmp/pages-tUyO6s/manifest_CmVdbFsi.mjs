globalThis.process ??= {}; globalThis.process.env ??= {};
import { f as decodeKey } from './chunks/astro/server_9tNGCJ6j.mjs';
import './chunks/astro-designed-error-pages_BGRw8lZw.mjs';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/noop-middleware_DzYqAHFH.mjs';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///C:/Users/Admin/Desktop/wazibiz%20code/project/","cacheDir":"file:///C:/Users/Admin/Desktop/wazibiz%20code/project/node_modules/.astro/","outDir":"file:///C:/Users/Admin/Desktop/wazibiz%20code/project/dist/","srcDir":"file:///C:/Users/Admin/Desktop/wazibiz%20code/project/src/","publicDir":"file:///C:/Users/Admin/Desktop/wazibiz%20code/project/public/","buildClientDir":"file:///C:/Users/Admin/Desktop/wazibiz%20code/project/dist/","buildServerDir":"file:///C:/Users/Admin/Desktop/wazibiz%20code/project/dist/_worker.js/","adapterName":"@astrojs/cloudflare","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"about/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/about","isIndex":false,"type":"page","pattern":"^\\/about\\/?$","segments":[[{"content":"about","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/about.astro","pathname":"/about","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"contact/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/contact","isIndex":false,"type":"page","pattern":"^\\/contact\\/?$","segments":[[{"content":"contact","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/contact.astro","pathname":"/contact","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["C:/Users/Admin/Desktop/wazibiz code/project/src/pages/about.astro",{"propagation":"none","containsHead":true}],["C:/Users/Admin/Desktop/wazibiz code/project/src/pages/contact.astro",{"propagation":"none","containsHead":true}],["C:/Users/Admin/Desktop/wazibiz code/project/src/pages/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000astro-internal:middleware":"_astro-internal_middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:src/pages/about@_@astro":"pages/about.astro.mjs","\u0000@astro-page:src/pages/contact@_@astro":"pages/contact.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"index.js","\u0000@astro-renderers":"renderers.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_CmVdbFsi.mjs","C:/Users/Admin/Desktop/wazibiz code/project/node_modules/unstorage/drivers/cloudflare-kv-binding.mjs":"chunks/cloudflare-kv-binding_DMly_2Gl.mjs","C:/Users/Admin/Desktop/wazibiz code/project/src/templates/about/AboutV2.jsx":"_astro/AboutV2.DSAWp7AT.js","C:/Users/Admin/Desktop/wazibiz code/project/src/templates/about/AboutV3.jsx":"_astro/AboutV3.Ix4bJvCo.js","C:/Users/Admin/Desktop/wazibiz code/project/src/templates/about/AboutV1.jsx":"_astro/AboutV1.Cu6ioO5u.js","C:/Users/Admin/Desktop/wazibiz code/project/src/templates/home/HomeV2.jsx":"_astro/HomeV2.DFb-NozN.js","C:/Users/Admin/Desktop/wazibiz code/project/src/templates/home/HomeV3.jsx":"_astro/HomeV3.Dg2fFcr1.js","C:/Users/Admin/Desktop/wazibiz code/project/src/templates/home/HomeV1.jsx":"_astro/HomeV1.C4_zo5Pi.js","C:/Users/Admin/Desktop/wazibiz code/project/src/templates/contact/ContactV2.jsx":"_astro/ContactV2.nvIeTtxk.js","C:/Users/Admin/Desktop/wazibiz code/project/src/templates/contact/ContactV3.jsx":"_astro/ContactV3.D-vYXdAD.js","C:/Users/Admin/Desktop/wazibiz code/project/src/templates/contact/ContactV1.jsx":"_astro/ContactV1.hIo0qslE.js","@astrojs/react/client.js":"_astro/client.nc8uITnr.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[],"assets":["/_astro/about.DBJ2osPt.css","/_astro/index.CyLIEUIV.css","/favicon.svg","/fonts/dm-sans-v17-latin-regular.woff2","/fonts/dosis-v34-latin-regular.woff2","/fonts/inter-v20-latin-regular.woff2","/fonts/lato-v25-latin-regular.woff2","/fonts/montserrat-v31-latin-regular.woff2","/fonts/nunito-v32-latin-regular.woff2","/fonts/open-sans-v44-latin-regular.woff2","/fonts/oswald-v57-latin-regular.woff2","/fonts/poppins-v24-latin-regular.woff2","/fonts/pt-sans-v18-latin-regular.woff2","/fonts/raleway-v37-latin-regular.woff2","/fonts/roboto-v50-latin-regular.woff2","/fonts/rubik-v31-latin-regular.woff2","/fonts/ubuntu-v21-latin-regular.woff2","/fonts/work-sans-v24-latin-regular.woff2","/_worker.js/index.js","/_worker.js/noop-entrypoint.mjs","/_worker.js/renderers.mjs","/_worker.js/_@astrojs-ssr-adapter.mjs","/_worker.js/_astro-internal_middleware.mjs","/images/plumbing-gallery-1.jpg","/images/plumbing-gallery-2.jpg","/images/plumbing-gallery-3.jpg","/images/plumbing-gallery-4.jpg","/images/plumbing-gallery-5.jpg","/images/plumbing-gallery-6.jpg","/images/plumbing-gallery-7.jpg","/images/plumbing-gallery-8.jpg","/images/plumbing-hero.jpg","/images/plumbing-logo-fixed.svg","/images/plumbing-logo.png","/images/plumbing-services.jpg","/images/plumbing-team.jpg","/_astro/AboutV1.Cu6ioO5u.js","/_astro/AboutV2.DSAWp7AT.js","/_astro/AboutV3.Ix4bJvCo.js","/_astro/client.nc8uITnr.js","/_astro/ContactForm.BKt5M5G7.js","/_astro/ContactV1.hIo0qslE.js","/_astro/ContactV2.nvIeTtxk.js","/_astro/ContactV3.D-vYXdAD.js","/_astro/HomeV1.C4_zo5Pi.js","/_astro/HomeV2.DFb-NozN.js","/_astro/HomeV3.Dg2fFcr1.js","/_astro/index.DK-fsZOb.js","/_astro/proxy.Do2t6QNa.js","/_astro/registry.YUztfzdQ.js","/_astro/Set1.B5O23P0y.js","/_astro/Set2.B5O23P0y.js","/_astro/Set3.B5O23P0y.js","/_worker.js/chunks/astro-designed-error-pages_BGRw8lZw.mjs","/_worker.js/chunks/astro_DX6r8GGC.mjs","/_worker.js/chunks/cloudflare-kv-binding_DMly_2Gl.mjs","/_worker.js/chunks/index_BTHmhXjC.mjs","/_worker.js/chunks/noop-middleware_DzYqAHFH.mjs","/_worker.js/chunks/proxy_CJXErlZf.mjs","/_worker.js/chunks/Set3_BSTJFMjO.mjs","/_worker.js/chunks/_@astro-renderers_CoNlSVxi.mjs","/_worker.js/chunks/_@astrojs-ssr-adapter_BwQqjBJh.mjs","/_worker.js/pages/about.astro.mjs","/_worker.js/pages/contact.astro.mjs","/_worker.js/pages/index.astro.mjs","/_worker.js/_astro/about.DBJ2osPt.css","/_worker.js/_astro/index.CyLIEUIV.css","/_worker.js/chunks/astro/server_9tNGCJ6j.mjs","/about/index.html","/contact/index.html","/index.html"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"serverIslandNameMap":[],"key":"It8ruMR9TwT0EcLrgGcaIbU+bhDI7tfpluj5vtwYRco=","sessionConfig":{"driver":"cloudflare-kv-binding","options":{"binding":"SESSION"}}});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = () => import('./chunks/cloudflare-kv-binding_DMly_2Gl.mjs');

export { manifest };
