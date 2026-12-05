import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const DEFAULT_SOURCE_DIR = "C:\\Users\\ediku\\Downloads\\AYOCPNS";
const OUTPUT_DIR = path.resolve("public/extra");
const PACKAGES_DIR = path.join(OUTPUT_DIR, "packages");

function parseSourceArg() {
  const idx = process.argv.indexOf("--source");
  if (idx !== -1 && process.argv[idx + 1]) {
    return path.resolve(process.argv[idx + 1]);
  }
  return DEFAULT_SOURCE_DIR;
}

const NAMED_ENTITIES = {
  nbsp: " ",
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  hellip: "...",
  ldquo: '"',
  rdquo: '"',
  lsquo: "'",
  rsquo: "'",
  ndash: "–",
  mdash: "—",
  times: "×",
  divide: "÷",
  minus: "−",
  plusmn: "±",
  le: "≤",
  ge: "≥",
  ne: "≠",
  approx: "≈",
  deg: "°",
  sup2: "²",
  sup3: "³",
  frac12: "½",
  frac14: "¼",
  frac34: "¾",
  alpha: "α",
  beta: "β",
  gamma: "γ",
  theta: "θ",
  pi: "π",
  sigma: "σ",
  Omega: "Ω",
  rarr: "→",
  larr: "←",
  harr: "↔",
};

function decodeHtmlEntities(str) {
  if (!str) return "";
  return str
    .replace(/\u00a0/g, " ")
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&([a-zA-Z0-9]+);/g, (full, name) => {
      if (Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, name)) {
        return NAMED_ENTITIES[name];
      }
      return full;
    });
}

function encodeImageUrl(url) {
  if (!url) return "";
  return decodeHtmlEntities(String(url)).trim().replace(/ /g, "%20");
}

function cleanInlineHtml(html) {
  if (!html) return "";
  let text = String(html);
  // Protect LaTeX/simple math superscript tags before stripping HTML
  text = text.replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi, (_, inner) => {
    const cleanInner = cleanInlineHtml(inner).trim();
    if (!cleanInner) return "";
    return /^[0-9a-zA-Z+-]+$/.test(cleanInner) ? `^${cleanInner}` : `^(${cleanInner})`;
  });
  text = text.replace(/<sub\b[^>]*>([\s\S]*?)<\/sub>/gi, (_, inner) => cleanInlineHtml(inner));
  text = text.replace(/<br\s*\/?>/gi, "\n");
  text = text.replace(/<[^>]+>/g, "");
  text = decodeHtmlEntities(text);
  return text
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .trim();
}

function formatMarkdownTable(rows, withHeadings = false) {
  if (!Array.isArray(rows) || rows.length === 0) return "";
  const cleanedRows = rows
    .map((row) =>
      Array.isArray(row)
        ? row.map((cell) => cleanInlineHtml(String(cell ?? "")).replace(/\|/g, "/").replace(/\n+/g, " ").trim())
        : []
    )
    .filter((row) => row.length > 0 && row.some((c) => c !== ""));

  if (cleanedRows.length === 0) return "";
  const colCount = Math.max(...cleanedRows.map((r) => r.length));
  const padded = cleanedRows.map((row) => {
    const copy = [...row];
    while (copy.length < colCount) copy.push("");
    return `| ${copy.join(" | ")} |`;
  });

  if (withHeadings && padded.length > 1) {
    const sep = `| ${Array(colCount).fill("---").join(" | ")} |`;
    return [padded[0], sep, ...padded.slice(1)].join("\n");
  }
  return padded.join("\n");
}

function htmlTableToMarkdown(tableHtml) {
  const rows = [];
  let hasTh = false;
  const rowMatches = [...tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
  for (let rIdx = 0; rIdx < rowMatches.length; rIdx++) {
    const rowInner = rowMatches[rIdx][1];
    const cells = [];
    for (const cellMatch of rowInner.matchAll(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
      if (cellMatch[1].toLowerCase() === "th" && rIdx === 0) hasTh = true;
      cells.push(cellMatch[2]);
    }
    if (cells.length > 0) rows.push(cells);
  }
  return formatMarkdownTable(rows, hasTh);
}

function htmlListToMarkdown(listHtml, ordered = false) {
  const items = [];
  let idx = 1;
  for (const m of listHtml.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
    const cleaned = htmlToMarkdown(m[1]).replace(/\n+/g, " ").trim();
    if (cleaned) {
      items.push(ordered ? `${idx}. ${cleaned}` : `• ${cleaned}`);
      idx++;
    }
  }
  return items.join("\n");
}

function htmlToMarkdown(raw) {
  if (!raw) return "";
  let s = String(raw).replace(/\r\n?/g, "\n");

  // 1. Convert <table>...</table> before stripping tags
  s = s.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (tbl) => {
    const md = htmlTableToMarkdown(tbl);
    return md ? `\n\n${md}\n\n` : "\n";
  });

  // 2. Convert <img> tags to ![Gambar Soal](url) on standalone lines
  s = s.replace(/<img\b[^>]*\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>/gi, (_, d1, d2, d3) => {
    const src = encodeImageUrl(d1 || d2 || d3 || "");
    return src ? `\n\n![Gambar Soal](${src})\n\n` : "";
  });

  // 3. Convert simple <ul> / <ol> lists
  s = s.replace(/<ol\b[^>]*>([\s\S]*?)<\/ol>/gi, (full) => `\n${htmlListToMarkdown(full, true)}\n`);
  s = s.replace(/<ul\b[^>]*>([\s\S]*?)<\/ul>/gi, (full) => `\n${htmlListToMarkdown(full, false)}\n`);

  // 4. Preserve <sup> syntax for MathText
  s = s.replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi, (_, inner) => {
    const cleanInner = cleanInlineHtml(inner).trim();
    if (!cleanInner) return "";
    return /^[0-9a-zA-Z+-]+$/.test(cleanInner) ? `^${cleanInner}` : `^(${cleanInner})`;
  });

  // 5. Paragraph & break structural separators
  s = s.replace(/<br\s*\/?>/gi, "\n");
  s = s.replace(/<\/(p|div|h[1-6]|blockquote)>/gi, "\n\n");
  s = s.replace(/<(p|div|h[1-6]|blockquote)\b[^>]*>/gi, "");

  // 6. Strip remaining tags & decode entities
  s = s.replace(/<[^>]+>/g, "");
  s = decodeHtmlEntities(s);

  // 7. Normalize line whitespace while preserving paragraphs
  const lines = s.split("\n").map((line) => {
    const trimmed = line.replace(/[ \t]+/g, " ").trim();
    return trimmed;
  });

  const out = [];
  let blankStreak = 0;
  for (const line of lines) {
    if (!line) {
      if (out.length > 0 && blankStreak === 0) {
        out.push("");
        blankStreak = 1;
      }
    } else {
      out.push(line);
      blankStreak = 0;
    }
  }
  while (out.length > 0 && out[out.length - 1] === "") out.pop();
  return out.join("\n").trim();
}

function renderEditorListItems(items, style = "unordered", depth = 0) {
  if (!Array.isArray(items)) return [];
  const lines = [];
  items.forEach((item, index) => {
    const indent = depth > 0 ? "  ".repeat(depth) : "";
    const prefix = style === "ordered" ? `${index + 1}. ` : "• ";
    if (typeof item === "string") {
      const txt = htmlToMarkdown(item).replace(/\n+/g, " ").trim();
      if (txt) lines.push(`${indent}${prefix}${txt}`);
    } else if (item && typeof item === "object") {
      const txt = htmlToMarkdown(item.content || "").replace(/\n+/g, " ").trim();
      if (txt) lines.push(`${indent}${prefix}${txt}`);
      if (Array.isArray(item.items) && item.items.length > 0) {
        lines.push(...renderEditorListItems(item.items, style, depth + 1));
      }
    }
  });
  return lines;
}

function editorJsToMarkdown(doc) {
  if (!doc || typeof doc !== "object" || !Array.isArray(doc.blocks)) return "";
  const parts = [];
  for (const block of doc.blocks) {
    if (!block || typeof block !== "object") continue;
    const data = block.data || {};
    switch (block.type) {
      case "paragraph":
      case "header":
      case "quote": {
        if (data.text != null) {
          const cleaned = htmlToMarkdown(String(data.text));
          if (cleaned) parts.push(cleaned);
        }
        break;
      }
      case "image": {
        const rawUrl = data.file?.url || data.url || "";
        const url = encodeImageUrl(rawUrl);
        if (url) {
          parts.push(`![Gambar Soal](${url})`);
          if (data.caption) {
            const cap = htmlToMarkdown(String(data.caption));
            if (cap) parts.push(cap);
          }
        }
        break;
      }
      case "table": {
        const tbl = formatMarkdownTable(data.content, Boolean(data.withHeadings));
        if (tbl) parts.push(tbl);
        break;
      }
      case "list": {
        const listLines = renderEditorListItems(data.items, data.style === "ordered" ? "ordered" : "unordered");
        if (listLines.length > 0) parts.push(listLines.join("\n"));
        break;
      }
      case "delimiter": {
        parts.push("---");
        break;
      }
      default: {
        if (typeof data.text === "string") {
          const cleaned = htmlToMarkdown(data.text);
          if (cleaned) parts.push(cleaned);
        }
      }
    }
  }
  return parts.join("\n\n").trim();
}

function normalizeRichContent(val) {
  if (!val) return "";
  if (typeof val === "string") return htmlToMarkdown(val);
  if (typeof val === "object") return editorJsToMarkdown(val);
  return "";
}

function mapCategory(rawCategory) {
  const s = String(rawCategory || "").toLowerCase();
  if (s.includes("wawasan") || s === "twk") return "TWK";
  if (s.includes("intelegensia") || s === "tiu") return "TIU";
  if (s.includes("karakteristik") || s === "tkp") return "TKP";
  return "TIU";
}

function normalizeSubject(rawSubject) {
  return decodeHtmlEntities(String(rawSubject || ""))
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanDisplayTitle(rawTitle, baseName) {
  let title = String(rawTitle || baseName || "").trim();
  title = title
    .replace(/\bTry\s*0ut\b/gi, "Try Out")
    .replace(/\bTryout\b/gi, "Try Out")
    .replace(/\bTry\s+out\b/g, "Try Out")
    .replace(/\b2O26\b/g, "2026")
    .replace(/--+/g, " - ")
    .replace(/\s+-\s+/g, " - ")
    .replace(/\s+/g, " ")
    .trim();
  return title;
}

function toSlug(input) {
  return String(input || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

const MONTH_ORDER = {
  januari: 1,
  februari: 2,
  maret: 3,
  april: 4,
  mei: 5,
  juni: 6,
  juli: 7,
  agustus: 8,
  september: 9,
  oktober: 10,
  november: 11,
  desember: 12,
};

function classifyPackage(cleanTitle, baseName, questions) {
  const isTryout = questions.length >= 20;
  const kind = isTryout ? "tryout" : "drill";

  if (isTryout) {
    let series = "Try Out Spesial & Akbar";
    let sequence = 900;

    const dayMatch = cleanTitle.match(/^Day\s+(\d+)\b/i);
    const weekMatch = cleanTitle.match(/^Week\s+(\d+)\b.*?([A-Za-z]+)\s+(\d{4})?/i);
    const regMatch = cleanTitle.match(/^Try Out\s+(\d+)$/i);
    const platOldMatch = !/2026/.test(cleanTitle) && /Platinum/i.test(cleanTitle);

    if (dayMatch) {
      series = "Challenge Harian 2024";
      sequence = Number.parseInt(dayMatch[1], 10);
    } else if (weekMatch) {
      series = "Challenge Mingguan 2024";
      const weekNum = Number.parseInt(weekMatch[1], 10);
      const monthName = (weekMatch[2] || "").toLowerCase();
      const monthNum = MONTH_ORDER[monthName] ?? 9;
      sequence = monthNum * 10 + weekNum;
    } else if (/2026/.test(cleanTitle)) {
      series = "SKD CPNS 2026";
      const numMatch = cleanTitle.match(/(?:#|Part\s*)(\d+)/i);
      const num = numMatch ? Number.parseInt(numMatch[1], 10) : 0;
      if (/FR Nasional/i.test(cleanTitle)) sequence = 100 + num;
      else if (/Pemanasan/i.test(cleanTitle)) sequence = 200 + num;
      else if (/Premium/i.test(cleanTitle)) sequence = 300 + num;
      else if (/Platinum/i.test(cleanTitle)) sequence = 400 + num;
      else sequence = 500 + num;
    } else if (platOldMatch) {
      series = "Try Out Platinum";
      const numMatch = cleanTitle.match(/(\d+)/);
      sequence = numMatch ? Number.parseInt(numMatch[1], 10) : 99;
    } else if (regMatch) {
      series = "Try Out Reguler";
      sequence = Number.parseInt(regMatch[1], 10);
    } else {
      series = "Try Out Spesial & Akbar";
      const numMatch = cleanTitle.match(/(\d+)/);
      sequence = numMatch ? Number.parseInt(numMatch[1], 10) : 50;
    }

    return {
      kind,
      series,
      category: "ALL",
      topic: series,
      sequence,
      durationMinutes: 100,
    };
  }

  // Drill package
  const drillMatch = baseName.match(/^Latihan\s+(TWK|TIU|TKP)\s+(\d+)\s*-+\s*(.+)$/i);
  if (drillMatch) {
    const category = drillMatch[1].toUpperCase();
    const sequence = Number.parseInt(drillMatch[2], 10);
    const topic = drillMatch[3].replace(/\s+/g, " ").trim();
    return {
      kind,
      series: `Drill ${category}`,
      category,
      topic,
      sequence,
      durationMinutes: 10,
    };
  }

  const fallbackCat = questions[0] ? mapCategory(questions[0].category) : "TIU";
  const fallbackTopic = questions[0] ? normalizeSubject(questions[0].subject) : cleanTitle;
  return {
    kind,
    series: `Drill ${fallbackCat}`,
    category: fallbackCat,
    topic: fallbackTopic || "Latihan Campuran",
    sequence: 999,
    durationMinutes: 10,
  };
}

const SERIES_ORDER = [
  "SKD CPNS 2026",
  "Try Out Reguler",
  "Try Out Platinum",
  "Challenge Harian 2024",
  "Challenge Mingguan 2024",
  "Try Out Spesial & Akbar",
];

async function main() {
  const sourceDir = parseSourceArg();
  console.log(`Reading AYOCPNS JSONs from: ${sourceDir}`);

  const entries = await readdir(sourceDir, { withFileTypes: true });
  const jsonFiles = entries
    .filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".json"))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, "id"));

  const hasilMap = new Map();
  for (const name of jsonFiles) {
    if (name.includes("--hasil-")) {
      const prefix = name.split("--hasil-")[0];
      hasilMap.set(prefix, name);
    }
  }

  await mkdir(PACKAGES_DIR, { recursive: true });
  // Clear existing files in packages dir to avoid stale leftovers
  const existingPkgFiles = await readdir(PACKAGES_DIR);
  await Promise.all(
    existingPkgFiles
      .filter((f) => f.endsWith(".json"))
      .map((f) => rm(path.join(PACKAGES_DIR, f), { force: true }))
  );

  const usedSlugs = new Set();
  const packagesMeta = [];
  let totalQuestions = 0;
  let tryoutCount = 0;
  let drillCount = 0;
  let withAnswerKeyCount = 0;
  let skippedCount = 0;

  for (const fileName of jsonFiles) {
    if (fileName.includes("--hasil-") || fileName === "laporan-antrean.json") continue;

    const baseName = fileName.replace(/\.json$/i, "");
    const rawContent = await readFile(path.join(sourceDir, fileName), "utf8");
    const data = JSON.parse(rawContent);

    if (!data || !Array.isArray(data.questions) || data.questions.length === 0) {
      skippedCount++;
      continue;
    }

    // Load optional --hasil match cleanly (no PII read)
    const hasilByNumber = new Map();
    const hasilFile = hasilMap.get(baseName);
    if (hasilFile) {
      const hasilRaw = await readFile(path.join(sourceDir, hasilFile), "utf8");
      const hasilJson = JSON.parse(hasilRaw);
      const hQuestions = hasilJson?.props?.submission?.tryout?.questions;
      if (Array.isArray(hQuestions)) {
        for (const hq of hQuestions) {
          if (hq && typeof hq.question_number === "number") {
            hasilByNumber.set(hq.question_number, hq);
          }
        }
      }
    }

    const cleanTitle = cleanDisplayTitle(data.title, baseName);
    let slug = toSlug(cleanTitle) || toSlug(baseName);
    if (usedSlugs.has(slug)) {
      let suffix = 2;
      while (usedSlugs.has(`${slug}-${suffix}`)) suffix++;
      slug = `${slug}-${suffix}`;
    }
    usedSlugs.add(slug);

    const metaInfo = classifyPackage(cleanTitle, baseName, data.questions);
    const id = `extra-${metaInfo.kind}-${slug}`;

    const composition = { TWK: 0, TIU: 0, TKP: 0 };
    const subjectsSet = new Set();
    let hasImages = false;
    let positiveKeyQuestions = 0;
    let explanationCount = 0;

    const normalizedQuestions = data.questions.map((q, index) => {
      const qNum = typeof q.question_number === "number" ? q.question_number : index + 1;
      const category = mapCategory(q.category);
      composition[category] = (composition[category] || 0) + 1;

      const topic = normalizeSubject(q.subject) || metaInfo.topic || category;
      if (topic) subjectsSet.add(topic);

      const prompt = normalizeRichContent(q.text);
      const hq = hasilByNumber.get(qNum);

      // Build lookup for hasil choice points
      const hChoicePoints = new Map();
      if (hq && Array.isArray(hq.choices)) {
        for (const hc of hq.choices) {
          if (hc && hc.choice) {
            hChoicePoints.set(String(hc.choice).toLowerCase(), Number(hc.point) || 0);
          }
        }
      }

      const rawChoices = Array.isArray(q.choices) ? q.choices : [];
      const choices = [];
      for (const c of rawChoices) {
        const cid = String(c?.choice || "").toLowerCase();
        if (!cid || cid === "f") continue;
        const label = normalizeRichContent(c.editorjs ?? c.text);
        if (!label) continue;
        const score = hq ? (hChoicePoints.get(cid) ?? 0) : 0;
        choices.push({ id: cid, label, score });
      }

      // Edge-case fix: non-TKP question with key_answer present in hasil but point=0 on server
      const rawKeyAnswer = hq?.key_answer ? String(hq.key_answer).toLowerCase().trim() : undefined;
      if (hq && category !== "TKP" && rawKeyAnswer) {
        const maxChoiceScore = choices.reduce((m, c) => Math.max(m, c.score), 0);
        if (maxChoiceScore === 0) {
          const target = choices.find((c) => c.id === rawKeyAnswer);
          if (target) target.score = 5;
        }
      }

      const maxScore = choices.reduce((m, c) => Math.max(m, c.score), 0);
      const hasKey = Boolean(hq && maxScore > 0);
      if (hasKey) positiveKeyQuestions++;

      const explanation = hq ? normalizeRichContent(hq.explanation) : "";
      if (explanation) explanationCount++;

      const combinedText = `${prompt}\n${explanation}\n${choices.map((c) => c.label).join("\n")}`;
      if (/!\[[^\]]*\]\([^)]+\)|\[img\]/i.test(combinedText)) {
        hasImages = true;
      }

      return {
        id: `${id}-q${qNum}`,
        number: qNum,
        category,
        topic,
        prompt,
        choices,
        explanation,
        hasKey,
        ...(rawKeyAnswer ? { keyAnswer: rawKeyAnswer } : {}),
      };
    });

    const hasAnswerKey = Boolean(hasilFile && positiveKeyQuestions > 0);
    const hasExplanation = explanationCount > 0;

    if (metaInfo.kind === "tryout") tryoutCount++;
    else drillCount++;
    if (hasAnswerKey) withAnswerKeyCount++;
    totalQuestions += normalizedQuestions.length;

    const meta = {
      id,
      slug,
      kind: metaInfo.kind,
      title: cleanTitle,
      series: metaInfo.series,
      category: metaInfo.category,
      topic: metaInfo.topic,
      sequence: metaInfo.sequence,
      questionCount: normalizedQuestions.length,
      durationMinutes: metaInfo.durationMinutes,
      hasAnswerKey,
      hasExplanation,
      hasImages,
      subjects: [...subjectsSet].sort((a, b) => a.localeCompare(b, "id")),
      composition,
    };

    packagesMeta.push(meta);

    await writeFile(
      path.join(PACKAGES_DIR, `${slug}.json`),
      JSON.stringify({ meta, questions: normalizedQuestions }),
      "utf8"
    );
  }

  // Deterministic clean sorting
  packagesMeta.sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === "tryout" ? -1 : 1;
    if (a.kind === "tryout") {
      const sa = SERIES_ORDER.indexOf(a.series);
      const sb = SERIES_ORDER.indexOf(b.series);
      if (sa !== sb) return (sa === -1 ? 99 : sa) - (sb === -1 ? 99 : sb);
      if (a.sequence !== b.sequence) return a.sequence - b.sequence;
      return a.title.localeCompare(b.title, "id");
    }
    const catOrder = { TWK: 1, TIU: 2, TKP: 3 };
    const ca = catOrder[a.category] ?? 9;
    const cb = catOrder[b.category] ?? 9;
    if (ca !== cb) return ca - cb;
    if (a.sequence !== b.sequence) return a.sequence - b.sequence;
    return a.title.localeCompare(b.title, "id");
  });

  // Build filter facets
  const seriesCounts = new Map();
  const drillTopicsByCategory = { TWK: new Map(), TIU: new Map(), TKP: new Map() };

  for (const pkg of packagesMeta) {
    if (pkg.kind === "tryout") {
      seriesCounts.set(pkg.series, (seriesCounts.get(pkg.series) || 0) + 1);
    } else if (pkg.category === "TWK" || pkg.category === "TIU" || pkg.category === "TKP") {
      const map = drillTopicsByCategory[pkg.category];
      map.set(pkg.topic, (map.get(pkg.topic) || 0) + 1);
    }
  }

  const tryoutSeries = SERIES_ORDER.filter((s) => seriesCounts.has(s)).map((name) => ({
    name,
    count: seriesCounts.get(name),
  }));

  const formatTopicList = (map) =>
    [...map.entries()]
      .map(([topic, count]) => ({ topic, count }))
      .sort((a, b) => a.topic.localeCompare(b.topic, "id"));

  const catalogIndex = {
    generatedAt: new Date().toISOString(),
    stats: {
      totalPackages: packagesMeta.length,
      tryoutCount,
      drillCount,
      totalQuestions,
      withAnswerKeyCount,
    },
    tryoutSeries,
    drillTopicsByCategory: {
      TWK: formatTopicList(drillTopicsByCategory.TWK),
      TIU: formatTopicList(drillTopicsByCategory.TIU),
      TKP: formatTopicList(drillTopicsByCategory.TKP),
    },
    packages: packagesMeta,
  };

  await writeFile(path.join(OUTPUT_DIR, "index.json"), JSON.stringify(catalogIndex), "utf8");

  console.log(
    `Imported ${packagesMeta.length} packages (${tryoutCount} tryout, ${drillCount} drill), ` +
      `${totalQuestions} questions, ${withAnswerKeyCount} with answer keys & explanations. Skipped: ${skippedCount}.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
