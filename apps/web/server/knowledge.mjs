import { readdirSync, readFileSync, lstatSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { unzipSync, strFromU8 } from "fflate";
import { XMLParser } from "fast-xml-parser";
const root = fileURLToPath(
  new URL("../../../engineering-playbook/", import.meta.url),
);
const workspace = fileURLToPath(new URL("../../../", import.meta.url));
function safe(path, base = root) {
  let dir = base;
  for (const part of path.split("/")) {
    dir = join(dir, part);
    if (!existsSync(dir) || lstatSync(dir).isSymbolicLink()) return false;
  }
  return true;
}
function list(dir) {
  return safe(dir) ? readdirSync(join(root, dir)) : [];
}
function office(bytes, word) {
  const wanted = word
    ? ["word/document.xml"]
    : ["xl/sharedStrings.xml", "xl/worksheets/sheet7.xml"];
  const zip = unzipSync(bytes, {
    filter: (f) => wanted.includes(f.name) && f.originalSize < 12000000,
  });
  const xml = (name) => strFromU8(zip[name]);
  if (word)
    return xml(wanted[0])
      .replaceAll("</w:p>", "\n")
      .replace(/<[^>]+>/g, "");
  const parser = new XMLParser({
    removeNSPrefix: true,
    ignoreAttributes: false,
    parseTagValue: false,
  });
  const strings = zip[wanted[0]] ? parser.parse(xml(wanted[0])).sst.si : [];
  const rows = parser.parse(xml(wanted[1])).worksheet.sheetData.row;
  return rows
    .slice(0, 50)
    .map((row) =>
      [row.c]
        .flat()
        .filter(Boolean)
        .map((c) => (c["@_t"] === "s" ? strings[c.v]?.t : (c.is?.t ?? c.v)))
        .join(" "),
    )
    .join("\n");
}
export function retrieve(question, current = question, history = "", role = "") {
  const docs = [],
    missing = [];
  function add(path, priority = 0, base = root) {
    const captain = base === workspace;
    if (!safe(path, base)) return;
    try {
      const bytes = readFileSync(join(base, path));
      const raw = path.endsWith(".md")
        ? bytes.toString()
        : office(bytes, path.endsWith(".docx"));
      const clean = raw
        .split(/\r?\n/)
        .filter(
          (line) =>
            !/(password|credential|secret|api.key|bearer |token|sk-[a-z0-9]{16})/i.test(
              line,
            ),
        )
        .join("\n")
        .replace(/[\w.+-]+@[\w.-]+/g, captain ? "$&" : "[email]");
      for (let i = 0; i < clean.length; i += 1400)
        docs.push({
          path,
          text: clean.slice(i, i + 1550),
          priority: i && !captain ? 0 : priority,
        });
    } catch {
      missing.push(path);
    }
  }
  const profile = /\b(neil|bestil|captain|cv|resume|biography|portfolio|career|work experience|professional background)\b/i;
  const personal = profile.test(current) ||
    (profile.test(history) && /\b(he|his|him|they|their|you|your|education|skills|experience|contact|availability)\b/i.test(current));
  if (personal || role === "Captain") {
    add("captain/about.md", 160, workspace);
    add("captain/faq.md", 130, workspace);
    add("captain/cv/Neil_Bestil_Master_CV.docx", 130, workspace);
    if (role === "Captain") {
      return { sources: docs.map(({ path, text }) => ({ path, text })), missing };
    }
  }
  add("README.md", 1);
  for (const dir of ["agents", "standards", "protocols"])
    for (const f of list(dir))
      if (/^[a-z-]+\.md$/.test(f)) add(dir + "/" + f, dir === "agents" ? 2 : 0);
  for (const slug of list("products").filter((s) => /^[a-z0-9-]+$/.test(s))) {
    const dir = "products/" + slug;
    add(dir + "/README.md", 100);
    for (const f of [
      "architecture.md",
      "ui.md",
      "uat/UAT-Test-Suite.xlsx",
      "B2B_Portal_Requirements_and_Project_Plan_clean.docx",
    ])
      add(dir + "/" + f, 5);
    const minutes = dir + "/meeting-minutes";
    list(minutes)
      .filter((f) => /^[\d_-]+meeting_minutes\.md$/.test(f))
      .sort()
      .reverse()
      .forEach((f, i) => add(minutes + "/" + f, i ? 0 : 15));
  }
  const terms = [
    ...new Set(question.toLowerCase().match(/[a-z0-9]{2,}/g)),
  ].filter(
    (t) =>
      ![
        "the",
        "and",
        "what",
        "are",
        "how",
        "for",
        "of",
        "to",
        "is",
        "in",
        "my",
        "about",
        "who",
      ].includes(t),
  );
  const normalized = current.toLowerCase().replace(/\s+/g, "-");
  const portfolio = /\b(projects|products|portfolio|registry)\b/i.test(current);
  const named = list("products").filter(slug =>
    /^[a-z0-9-]+$/.test(slug) && (normalized.includes(slug) ||
      (slug === "b2b-portal" && /\bb2b\b/i.test(current))));
  function score(d) {
    return (
      d.priority + (d.path.endsWith(".xlsx") && /uat|acceptance|readiness/i.test(question) ? 60 : 0) +
      terms.reduce(
        (s, t) =>
          s +
          (d.path.includes(t) ? 2 : 0) +
          (d.text.toLowerCase().includes(t) ? 4 : 0),
        0,
      )
    );
  }
  return {
    sources: docs
      .filter(d => portfolio || !named.length || !d.path.startsWith("products/") ||
        named.includes(d.path.split("/")[1]))
      .filter(d => d.priority >= 100 || score(d) > d.priority)
      .sort((a, b) => score(b) - score(a))
      .slice(0, 12)
      .map(({ path, text }) => ({ path, text })),
    missing,
  };
}
