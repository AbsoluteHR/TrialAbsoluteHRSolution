import http from "k6/http";
import { Counter, Trend } from "k6/metrics";
import { check, group, sleep } from "k6";

const baseUrl = (__ENV.BASE_URL || "http://127.0.0.1:5000").replace(/\/+$/, "");
const targetHost = baseUrl
  .match(/^https?:\/\/(\[[^\]]+\]|[^/:?#]+)(?::\d+)?(?:[/?#]|$)/)?.[1]
  ?.replace(/^\[|\]$/g, "");
const localHosts = new Set(["127.0.0.1", "localhost", "::1"]);

if (!targetHost) {
  throw new Error("BASE_URL must be a valid absolute HTTP or HTTPS URL.");
}

if (!localHosts.has(targetHost) && __ENV.ALLOW_NONLOCAL_TARGET !== "true") {
  throw new Error(
    "Refusing to send load to a non-local host. Set ALLOW_NONLOCAL_TARGET=true only after obtaining explicit authorization for a staging target.",
  );
}

const sections = [
  { name: "Homepage", anchor: "" },
  { name: "About section", anchor: "#about" },
  { name: "Services section", anchor: "#services" },
  { name: "Recruitment section", anchor: "#recruitment" },
  { name: "Contact section", anchor: "#contact" },
];
const sectionMetrics = Object.fromEntries(
  sections.map(({ name }) => [
    name,
    {
      count: new Counter(`section_requests_${name.toLowerCase().replaceAll(" ", "_")}`),
      duration: new Trend(`section_duration_${name.toLowerCase().replaceAll(" ", "_")}`, true),
    },
  ]),
);
const staticAssetDuration = new Trend("static_asset_duration_ms", true);

const stages =
  __ENV.SMOKE_TEST === "true"
    ? [
        { duration: "2s", target: 1 },
        { duration: "2s", target: 1 },
        { duration: "1s", target: 0 },
      ]
    : [
        { duration: "10s", target: 50 },
        { duration: "10s", target: 50 },
        { duration: "10s", target: 100 },
        { duration: "10s", target: 100 },
        { duration: "10s", target: 250 },
        { duration: "10s", target: 250 },
        { duration: "10s", target: 500 },
        { duration: "10s", target: 500 },
        { duration: "10s", target: 1000 },
        { duration: "20s", target: 1000 },
        { duration: "10s", target: 0 },
      ];

export const options = {
  scenarios: {
    stepped_static_site_load: {
      executor: "ramping-vus",
      startVUs: 0,
      stages,
      gracefulRampDown: "5s",
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    checks: ["rate>0.99"],
    http_req_duration: ["p(95)<5000"],
  },
  summaryTrendStats: ["avg", "med", "p(90)", "p(95)", "p(99)", "max"],
};

export function setup() {
  const response = http.get(`${baseUrl}/`, {
    tags: { name: "setup_homepage" },
    timeout: "10s",
  });
  check(response, {
    "staging homepage responds with HTTP 200": (result) => result.status === 200,
  });

  if (response.status !== 200 || !response.body) {
    throw new Error(
      `The local/staging homepage did not return HTTP 200 (received ${response.status}).`,
    );
  }

  const stylesheet = response.body.match(/href="([^"]*\/_astro\/[^"]+\.css)"/)?.[1];
  const script = response.body.match(/src="([^"]*\/_astro\/[^"]+\.js)"/)?.[1];
  const heroImage = response.body.match(/src="([^"]*\/_astro\/[^"]+\.webp)"/)?.[1];

  if (!stylesheet || !script || !heroImage) {
    throw new Error(
      "Could not locate the built CSS, JavaScript and optimized hero image in the generated homepage.",
    );
  }

  return {
    staticAssets: [
      { name: "Site stylesheet", path: stylesheet },
      { name: "Site JavaScript", path: script },
      { name: "Optimized hero image", path: heroImage },
    ],
  };
}

export default function ({ staticAssets }) {
  const section = sections[(__VU + __ITER) % sections.length];

  group(section.name, () => {
    const response = http.get(`${baseUrl}/${section.anchor}`, {
      tags: { name: "page_html", section: section.name },
      timeout: "10s",
    });
    sectionMetrics[section.name].count.add(1);
    sectionMetrics[section.name].duration.add(response.timings.duration);
    check(response, {
      [`${section.name} responds with HTTP 200`]: (result) => result.status === 200,
    });
  });

  if (__ITER % 3 === 0) {
    const asset = staticAssets[(__VU + __ITER) % staticAssets.length];
    const response = http.get(`${baseUrl}${asset.path}`, {
      tags: { name: "static_asset", asset: asset.name },
      timeout: "10s",
    });
    staticAssetDuration.add(response.timings.duration);
    check(response, {
      [`${asset.name} responds with HTTP 200`]: (result) => result.status === 200,
    });
  }

  sleep(1);
}

export function handleSummary(data) {
  const metric = (name, key) => data.metrics[name]?.values?.[key] ?? null;
  const sectionResults = Object.fromEntries(
    sections.map(({ name }) => {
      const key = name.toLowerCase().replaceAll(" ", "_");
      return [
        name,
        {
          requests: metric(`section_requests_${key}`, "count"),
          avgResponseMs: metric(`section_duration_${key}`, "avg"),
          medianResponseMs: metric(`section_duration_${key}`, "med"),
          p95ResponseMs: metric(`section_duration_${key}`, "p(95)"),
        },
      ];
    }),
  );
  const totalRequests = metric("http_reqs", "count");
  const failedRequestRate = metric("http_req_failed", "rate");
  const report = {
    note:
      "Synthetic virtual-user results against the configured local/staging static host; not production Firebase CDN capacity.",
    virtualUsersConfigured: [50, 100, 250, 500, 1000],
    maximumVirtualUsersConfigured: 1000,
    avgResponseMs: metric("http_req_duration", "avg"),
    medianResponseMs: metric("http_req_duration", "med"),
    p95ResponseMs: metric("http_req_duration", "p(95)"),
    requestsPerSecond: metric("http_reqs", "rate"),
    failedRequestRate,
    checksPassedRate: metric("checks", "rate"),
    bytesReceivedPerSecond: metric("data_received", "rate"),
    bytesSentPerSecond: metric("data_sent", "rate"),
    totalRequests,
    totalFailedRequests: Math.round(totalRequests * failedRequestRate),
    pageSections: sectionResults,
    staticAssets: {
      avgResponseMs: metric("static_asset_duration_ms", "avg"),
      medianResponseMs: metric("static_asset_duration_ms", "med"),
      p95ResponseMs: metric("static_asset_duration_ms", "p(95)"),
    },
  };

  return {
    stdout: `\nLOAD TEST SUMMARY\n${JSON.stringify(report, null, 2)}\n`,
  };
}
