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
    h1: "Ride to Relax. We Do the Rest.",
    title:
      "Coffee Cabs | Luxury Outstation Cabs, Force Urbania & Tempo Traveller in Bengaluru",
    description:
      "Bengaluru's premier chauffeur-driven travel service. Book Innova Crysta, Force Urbania, Luxury Tempo Travellers & Mini Buses for outstation trips, airport transfers & corporate travel.",
    isDetail: false,
  },
  {
    route: "/travel",
    h1: "100 Karnataka Travel Destinations & Outstation Cabs",
    title: "100 Karnataka Travel Destinations & Outstation Cabs | Coffee Cabs",
    description:
      "Explore 100 curated Karnataka travel destinations from Bengaluru. Filter by region, distance, and categories. Rent Toyota Innova Crysta & Force Urbania cabs.",
    isDetail: false,
  },
  {
    route: "/travel/packages",
    h1: "Outstation Tour Packages from Bengaluru",
    title: "Outstation Tour Packages from Bengaluru | Coffee Cabs",
    description:
      "Explore custom outstation tour packages from Bengaluru. Heritage, Hill stations, Waterfalls, Wildlife & Coastal tours with private chauffeur vehicles.",
    isDetail: false,
  },
  {
    route: "/fleet",
    h1: "Travel in Comfort. Arrive in Style.",
    title:
      "Fleet | Toyota Innova Crysta, Force Urbania & Tempo Traveller | Coffee Cabs",
    description:
      "Explore the Coffee Cabs commercial fleet. Toyota Innova Crysta, Force Urbania 12-seater, 17-seater & Tempo Travellers with professional chauffeurs.",
    isDetail: false,
  },
  {
    route: "/routes",
    h1: "Bengaluru Outstation Taxi Routes & Cabs",
    title: "Bengaluru Outstation Taxi Routes & Cabs | Coffee Cabs",
    description:
      "Book outstation cabs from Bengaluru to Mysuru, Coorg, Chikkamagaluru, Hampi, Udupi, Gokarna, Mangaluru, Ooty & Goa. One-way & round trip.",
    isDetail: false,
  },
  {
    route: "/booking",
    h1: "Plan Your Journey",
    title: "Plan Your Journey | Vehicle Booking & Enquiry | Coffee Cabs",
    description:
      "Book your outstation cab, Toyota Innova Crysta, Force Urbania or Tempo Traveller with Coffee Cabs. Phone: +91 76767 26209.",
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
    title: "Contact Coffee Cabs | 24/7 Dispatch & Booking Support",
    description:
      "Contact Coffee Cabs in Bengaluru for outstation cab bookings, corporate travel, and custom tour packages. Call +91 76767 26209.",
    isDetail: false,
  },
];

function extractRecords(filePath, prefix, parentName, parentPath, buildTitle, buildDesc) {
  const raw = fs.readFileSync(path.resolve(filePath), "utf8");
  const slugs = [...raw.matchAll(/(?:"slug"|slug):\s*["']([^"']+)["']/g)].map(
    (m) => m[1]
  );
  const names = [
    ...raw.matchAll(/(?:"title"|"name"|title|name):\s*["']([^"']+)["']/g),
  ].map((m) => m[1]);

  return slugs.map((slug, idx) => {
    const label = names[idx] || slug;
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
  (t) => `${t} | Outstation Cab Booking | Coffee Cabs`,
  (t) =>
    `Book ${t} with Coffee Cabs. Transparent owner-approved per-km fares for Innova Crysta, Force Urbania & Tempo Traveller.`
);

const destinationRoutes = extractRecords(
  "src/app/data/destinations.ts",
  "/travel/destinations",
  "Travel",
  "/travel",
  (n) => `${n} Travel Guide & Outstation Cabs | Coffee Cabs`,
  (n) =>
    `Plan your trip to ${n} from Bengaluru with Coffee Cabs. Private chauffeur-driven cabs, travel tips & route info.`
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

  const seoTags = [
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDesc}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDesc}" />`,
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
