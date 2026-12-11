import fs from "fs";
import path from "path";

const distDir = path.resolve("dist");
const publicDir = path.resolve("public");
const templatePath = path.join(distDir, "index.html");
const template = fs.readFileSync(templatePath, "utf8");
const BASE_URL = "https://gagangowdap.github.io/coffee";

const STATIC_ROUTES = [
  {
    route: "/",
    h1: "Reliable Bangalore Outstation Cabs for Every Journey",
    title: "Bangalore Outstation Cabs & Taxi Service | Coffee Cabs",
    description:
      "Book reliable Bangalore outstation cabs with Coffee Cabs. Explore Karnataka, Coorg, Mysore, Chikmagalur and more with comfortable cars, experienced drivers and flexible travel packages.",
    isDetail: false,
  },
  {
    route: "/travel",
    h1: "Explore Karnataka from Bengaluru",
    title:
      "Places to Visit Near Bangalore | Weekend Getaways & Karnataka Destinations | Coffee Cabs",
    description:
      "Discover 100 places to visit near Bangalore and weekend getaways from Bangalore. Explore Karnataka tourist destinations with Coffee Cabs.",
    isDetail: false,
  },
  {
    route: "/travel/packages",
    h1: "Outstation Tour Packages from Bengaluru",
    title:
      "Karnataka Tour Packages from Bangalore | Weekend & Family Trips | Coffee Cabs",
    description:
      "Book Karnataka tour packages from Bangalore with Coffee Cabs. Explore Bangalore weekend trip packages and family trip packages from Bangalore with private chauffeurs.",
    isDetail: false,
  },
  {
    route: "/fleet",
    h1: "TRAVEL IN COMFORT. ARRIVE IN STYLE.",
    title: "Car Rental in Bangalore | SUV & Tempo Traveller Rental | Coffee Cabs",
    description:
      "Car rental in Bangalore with Coffee Cabs. Book SUV rental with driver Bangalore, Toyota Innova Crysta, Force Urbania, and Tempo Traveller rental Bangalore.",
    isDetail: false,
  },
  {
    route: "/routes",
    h1: "Bengaluru Outstation Taxi Routes & Cabs",
    title: "One Way Taxi Bangalore & Round Trip Outstation Cabs | Coffee Cabs",
    description:
      "Book one way taxi Bangalore and round trip cab Bangalore with Coffee Cabs. Direct Bangalore to Mysore, Coorg, Chikmagalur, Hampi & Ooty cab service.",
    isDetail: false,
  },
  {
    route: "/booking",
    h1: "Plan Your Journey",
    title: "Online Cab Booking Bangalore | Outstation Taxi Booking | Coffee Cabs",
    description:
      "Fast online cab booking Bangalore with Coffee Cabs. Outstation cab booking Bangalore and Bangalore taxi booking for Innova Crysta, Force Urbania & Tempo Traveller.",
    isDetail: false,
  },
  {
    route: "/pricing",
    h1: "Transparent Outstation Cab Tariff & Pricing",
    title: "Transparent Outstation Cab Tariff & Pricing | Coffee Cabs",
    description:
      "View Coffee Cabs owner-approved per-km rates for Innova Crysta, Force Urbania, Tempo Traveller, and Luxury Buses.",
    isDetail: false,
  },
  {
    route: "/contact",
    h1: "Contact Coffee Cabs",
    title: "Coffee Cabs Bangalore | 24/7 Cab Service in Bangalore",
    description:
      "Contact Coffee Cabs Bangalore for reliable cab service in Bangalore, outstation bookings, and corporate travel. Call +91 76767 26209.",
    isDetail: false,
  },
];

function extractRecords(filePath, prefix, parentName, parentPath, buildTitle, buildDesc) {
  const raw = fs.readFileSync(path.resolve(filePath), "utf8");
  const slugMatches = [
    ...raw.matchAll(/(?:"slug"|slug):\s*["']([^"']+)["']/g),
  ];

  return slugMatches.map((m) => {
    const slug = m[1];
    const start = Math.max(0, m.index - 200);
    const end = Math.min(raw.length, m.index + 200);
    const windowText = raw.slice(start, end);
    const nameMatch = windowText.match(
      /(?:"title"|"name"|title|name):\s*["']([^"']+)["']/
    );
    const label = nameMatch ? nameMatch[1] : slug;
    return {
      route: `${prefix}/${slug}`,
      h1: label,
      title: buildTitle(label),
      description: buildDesc(label),
      isDetail: true,
      parentName,
      parentPath,
    };
  });
}

const packageRoutes = extractRecords(
  "src/app/data/packages.ts",
  "/travel/packages",
  "Packages",
  "/travel/packages",
  (t) => `${t} | Coffee Cabs Tour Package`,
  (t) =>
    `Book ${t} with Coffee Cabs. Private AC chauffeur-driven Innova Crysta, Force Urbania & Tempo Traveller from Bengaluru.`
);

const vehicleRoutes = extractRecords(
  "src/app/data/vehicles.ts",
  "/fleet",
  "Fleet",
  "/fleet",
  (n) => `${n} Rental & Outstation Cab | Coffee Cabs`,
  (n) =>
    `Rent ${n} with professional chauffeur from Coffee Cabs Bengaluru for outstation trips, airport transfers & group travel.`
);

const routePages = extractRecords(
  "src/app/data/routes.ts",
  "/routes",
  "Routes",
  "/routes",
  (t) => `${t} | One-Way & Round Trip Taxi | Coffee Cabs`,
  (t) =>
    `Book ${t} one-way taxi or round-trip outstation cab with Coffee Cabs. Transparent owner-approved per-km fares for Innova Crysta, Force Urbania & Tempo Traveller.`
);

const destinationRoutes = extractRecords(
  "src/app/data/destinations.ts",
  "/travel/destinations",
  "Travel",
  "/travel",
  (n) => `Bangalore to ${n} Cab & Travel Guide | Coffee Cabs`,
  (n) =>
    `Book a reliable Bangalore to ${n} cab or taxi with Coffee Cabs. Explore ${n} with chauffeur-driven Innova Crysta, Force Urbania & Tempo Traveller.`
);

const ALL_ROUTES = [
  ...STATIC_ROUTES,
  ...packageRoutes,
  ...vehicleRoutes,
  ...routePages,
  ...destinationRoutes,
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildJsonLd(entry, canonical) {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: entry.title,
      description: entry.description,
      url: canonical,
      publisher: {
        "@type": "Organization",
        name: "Coffee Cabs",
        url: `${BASE_URL}/`,
      },
    },
  ];

  if (entry.isDetail) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: entry.parentName,
          item: `${BASE_URL}${entry.parentPath}`,
        },
        { "@type": "ListItem", position: 3, name: entry.h1, item: canonical },
      ],
    });
  }

  return `<script type="application/ld+json">${JSON.stringify(schemas)}</script>`;
}

function buildBodyContent(entry) {
  const safeH1 = escapeHtml(entry.h1);
  const safeDesc = escapeHtml(entry.description);
  const breadcrumb = entry.isDetail
    ? `<nav aria-label="Breadcrumb"><a href="/coffee/">Home</a> / <a href="/coffee${entry.parentPath}">${escapeHtml(entry.parentName)}</a> / <span>${safeH1}</span></nav>`
    : "";

  return `<main class="sr-only-prerender" style="padding:2rem;max-width:64rem;margin:0 auto;font-family:sans-serif;color:#3D302B;background:#FFFDF7">${breadcrumb}<h1>${safeH1}</h1><p>${safeDesc}</p><nav aria-label="Primary"><a href="/coffee/">Home</a> | <a href="/coffee/travel">Travel</a> | <a href="/coffee/fleet">Fleet</a> | <a href="/coffee/travel/packages">Packages</a> | <a href="/coffee/routes">Routes</a> | <a href="/coffee/booking">Request Booking</a></nav></main>`;
}

function buildHtml(entry) {
  const canonical =
    entry.route === "/" ? `${BASE_URL}/` : `${BASE_URL}${entry.route}`;
  const safeTitle = escapeHtml(entry.title);
  const safeDesc = escapeHtml(entry.description);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);

  if (/<meta\s+name="description"/i.test(html)) {
    html = html.replace(
      /<meta\s+name="description"[^>]*>/i,
      `<meta name="description" content="${safeDesc}" />`
    );
  } else {
    html = html.replace(
      "</head>",
      `  <meta name="description" content="${safeDesc}" />\n  </head>`
    );
  }

  const ogImageUrl = "https://gagangowdap.github.io/coffee/images/og-coffee-cabs.jpg";
  const seoTags = [
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDesc}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${ogImageUrl}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Coffee Cabs - Bangalore Outstation Cabs and Karnataka Travel" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    `<meta name="twitter:image" content="${ogImageUrl}" />`,
    buildJsonLd(entry, canonical),
  ].join("\n    ");

  html = html.replace("</head>", `    ${seoTags}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${buildBodyContent(entry)}</div>`
  );
  return html;
}

// Copy raw template to 404.html for GitHub Pages SPA fallback
fs.copyFileSync(templatePath, path.join(distDir, "404.html"));

let count = 0;
for (const entry of ALL_ROUTES) {
  const html = buildHtml(entry);
  if (entry.route === "/") {
    fs.writeFileSync(templatePath, html, "utf8");
  } else {
    const outDir = path.join(distDir, entry.route.replace(/^\//, ""));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
  }
  count++;
}

// Generate sitemap.xml in public/ and dist/
const sitemapUrls = ALL_ROUTES.map((entry) => {
  const loc = entry.route === "/" ? `${BASE_URL}/` : `${BASE_URL}${entry.route}`;
  return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`;
}).join("\n");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

console.log(
  `Full SEO prerender complete: ${count} HTML files (${packageRoutes.length} packages, ${vehicleRoutes.length} vehicles, ${routePages.length} routes, ${destinationRoutes.length} destinations, ${STATIC_ROUTES.length} static) + sitemap.xml (${ALL_ROUTES.length} URLs)`
);
