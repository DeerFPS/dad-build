import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const appShell = await readFile("src/app-template.html", "utf8");
const pwaHtml = appShell
  .replace(
    "<title>Dark and Darker 配装计算器</title>",
    `<title>Dark and Darker 配装计算器</title>
    <meta name="theme-color" content="#101114" />
    <link rel="manifest" href="./manifest.webmanifest" />
    <link rel="icon" href="./icon.svg" />`
  )
  .replace(
    "</body>",
    `    <script>
      if ("serviceWorker" in navigator) {
        window.addEventListener("load", () => {
          navigator.serviceWorker.register("./sw.js");
        });
      }
    </script>
  </body>`
  );

await rm("pwa", { recursive: true, force: true });
await mkdir("pwa/src", { recursive: true });
await mkdir("pwa/data", { recursive: true });

await writeFile("pwa/index.html", pwaHtml);
await cp("styles.css", "pwa/styles.css");
await cp("src/app.js", "pwa/src/app.js");
await cp("src/equipment.js", "pwa/src/equipment.js");
await cp("src/formulas.js", "pwa/src/formulas.js");
await cp("data/equipment-snapshot.json", "pwa/data/equipment-snapshot.json");
await cp("data/enchantments-snapshot.json", "pwa/data/enchantments-snapshot.json");

await writeFile(
  "pwa/manifest.webmanifest",
  `${JSON.stringify(
    {
      name: "Dark and Darker 配装计算器",
      short_name: "DAD 配装",
      description: "离线可用的 Dark and Darker 配装与数值计算器",
      start_url: "./",
      scope: "./",
      display: "standalone",
      background_color: "#101114",
      theme_color: "#101114",
      icons: [
        {
          src: "./icon.svg",
          sizes: "any",
          type: "image/svg+xml",
          purpose: "any maskable",
        },
      ],
    },
    null,
    2
  )}\n`
);

await writeFile(
  "pwa/icon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="96" fill="#101114"/>
  <path d="M256 58 394 126v98c0 96-54 181-138 230-84-49-138-134-138-230v-98L256 58Z" fill="#d2a653"/>
  <path d="M256 104 354 152v78c0 68-38 131-98 171-60-40-98-103-98-171v-78l98-48Z" fill="#181b20"/>
  <path d="M172 260h168v34H172zm38-72h92l38 44H172z" fill="#f0c76b"/>
</svg>
`
);

await writeFile(
  "pwa/sw.js",
  `const CACHE_NAME = "dad-build-pwa-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.webmanifest",
  "./icon.svg",
  "./src/app.js",
  "./src/equipment.js",
  "./src/formulas.js",
  "./data/equipment-snapshot.json",
  "./data/enchantments-snapshot.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
`
);

console.log("Wrote PWA backup to pwa/");
