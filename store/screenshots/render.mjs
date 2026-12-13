// Renders the App Store images and the README images from template.html with headless Chrome.
//
//   node store/screenshots/render.mjs            all languages
//   node store/screenshots/render.mjs tr en      only these
//
// App Store (no transparency, as Apple requires) -> store/output/ios/<lang>/<size>/
//   1206x2622  iPhone with Dynamic Island, medium display (the required size)
//   1320x2868  iPhone with Dynamic Island, large display
// README -> docs/images/
//
// Set CHROME to a Chrome or Edge executable if it is not in the usual place.
// Afterwards run fix_images.py to drop the alpha channel and check the sizes.

import { execFile } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { URLSearchParams, fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, "../..");
const LANGS = ["tr", "en", "de", "fr", "ru", "bs"];
const SCREENS = ["home", "light", "drawer", "list", "history", "new"];
const STORE_SIZES = [
  { name: "1206x2622", w: 402, h: 874 },
  { name: "1320x2868", w: 440, h: 956 },
];
const README_SCREENS = ["home", "light", "drawer", "list", "history", "new"];

const chrome =
  process.env.CHROME ||
  [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
  ].find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome not found: set CHROME to its path");

// Everything the page needs, in one script: strings, suggestions, icon codes, headlines.
function writeData() {
  const strings = Object.fromEntries(
    LANGS.map((l) => [
      l,
      JSON.parse(readFileSync(join(repo, `i18n/locales/${l}.json`), "utf8")),
    ]),
  );
  const src = readFileSync(join(repo, "constants/Recommendations.ts"), "utf8");
  const items = {};
  for (const m of src.matchAll(
    /id:\s*"(\d+)",\s*arabic:\s*"([^"]*)",\s*target:\s*(\d+)/g,
  )) {
    items[m[1]] = { arabic: m[2], target: Number(m[3]) };
  }
  const sections = src
    .split(/title:\s*"/)
    .slice(1)
    .map((part) => ({
      title: part.slice(0, part.indexOf('"')),
      data: [...part.matchAll(/id:\s*"(\d+)"/g)].map((m) => m[1]),
    }));
  const glyphs = JSON.parse(
    readFileSync(
      join(
        repo,
        "node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/Ionicons.json",
      ),
      "utf8",
    ),
  );
  const headlines = JSON.parse(
    readFileSync(join(here, "headlines.json"), "utf8"),
  );
  mkdirSync(join(here, "build"), { recursive: true });
  writeFileSync(
    join(here, "build/data.js"),
    `window.DATA = ${JSON.stringify({ strings, recommendations: { items, sections }, glyphs, headlines })};\n`,
  );
}

function shoot({ params, w, h, scale, out, transparent }) {
  mkdirSync(dirname(out), { recursive: true });
  const url = `${pathToFileURL(join(here, "template.html"))}?${new URLSearchParams(params)}`;
  const args = [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--allow-file-access-from-files",
    "--no-first-run",
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "zikir-shot-"))}`,
    `--force-device-scale-factor=${scale}`,
    `--window-size=${w},${h}`,
    "--virtual-time-budget=6000",
    `--screenshot=${out}`,
  ];
  if (transparent) args.push("--default-background-color=00000000");
  args.push(url);
  return new Promise((ok, fail) =>
    execFile(chrome, args, { timeout: 60000 }, (err) =>
      err ? fail(err) : ok(out),
    ),
  );
}

async function runAll(jobs, workers = 4) {
  let next = 0;
  await Promise.all(
    Array.from({ length: workers }, async () => {
      while (next < jobs.length) {
        const job = jobs[next++];
        await shoot(job);
        console.log(
          "✓",
          job.out.replace(repo + "\\", "").replace(repo + "/", ""),
        );
      }
    }),
  );
}

const langs = process.argv.slice(2).length ? process.argv.slice(2) : LANGS;
writeData();

const jobs = [];
for (const lang of langs) {
  for (const size of STORE_SIZES) {
    SCREENS.forEach((screen, i) => {
      jobs.push({
        params: { mode: "store", screen, lang, w: size.w, h: size.h },
        w: size.w,
        h: size.h,
        scale: 3,
        out: join(
          repo,
          `store/output/ios/${lang}/${size.name}/${String(i + 1).padStart(2, "0")}-${screen}.png`,
        ),
      });
    });
  }
}
// The README shows Turkish first and English below it.
for (const lang of ["tr", "en"].filter((l) => langs.includes(l))) {
  for (const screen of README_SCREENS) {
    jobs.push({
      params: { mode: "plain", screen, lang },
      w: 402,
      h: 874,
      scale: 1.5,
      transparent: true,
      out: join(repo, `docs/images/${lang}/${screen}.png`),
    });
  }
  jobs.push({
    params: { mode: "banner", lang, w: 1600, h: 860 },
    w: 1600,
    h: 860,
    scale: 1,
    out: join(repo, `docs/images/${lang}/banner.png`),
  });
}

await runAll(jobs);
console.log(`Done: ${jobs.length} images.`);
