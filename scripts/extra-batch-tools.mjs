import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const EXTRA_DIR = path.resolve("public/extra");
const INDEX_PATH = path.join(EXTRA_DIR, "index.json");
const PACKAGES_DIR = path.join(EXTRA_DIR, "packages");

const SCRATCH_ROOT =
  "C:\\Users\\ediku\\.gemini\\antigravity\\brain\\631e9390-1796-44f1-aa1e-f9e67738d7a3\\scratch";
const BATCHES_DIR = path.join(SCRATCH_ROOT, "extra-drill-batches");
const SOLUTIONS_DIR = path.join(SCRATCH_ROOT, "extra-drill-solutions");
const IMAGES_DIR = path.join(SCRATCH_ROOT, "extra-drill-images");

const TRYOUT_BATCHES_DIR = path.join(SCRATCH_ROOT, "extra-tryout-batches");
const TRYOUT_SOLUTIONS_DIR = path.join(SCRATCH_ROOT, "extra-tryout-solutions");
const TRYOUT_IMAGES_DIR = path.join(SCRATCH_ROOT, "extra-tryout-images");
const TRYOUT_MANIFEST_PATH = path.join(TRYOUT_BATCHES_DIR, "manifest.json");

const KNOWN_SOURCE_QUIRKS = new Set([
  "extra-tryout-day-05-try-out-challenge-2024-q40",
  "extra-tryout-day-29-try-out-challenge-2024-q88",
  "extra-tryout-week-1-platinum-challenge-agustus-2024-q42",
  "extra-tryout-try-out-skd-2024-premium-1-q32",
]);

function resolveWorkbookPath(batchId) {
  return batchId.startsWith("to-")
    ? path.join(TRYOUT_BATCHES_DIR, `${batchId}.json`)
    : path.join(BATCHES_DIR, `${batchId}.json`);
}

function normalizeText(str) {
  return String(str || "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function makeExactKey(q) {
  const promptNorm = normalizeText(q.prompt);
  const choicesNorm = (q.choices || []).map((c) => normalizeText(c.label)).join("|");
  return `${promptNorm}|||${choicesNorm}`;
}

function extractImageUrls(q) {
  const texts = [q.prompt || "", ...(q.choices || []).map((c) => c.label || "")];
  const urls = [];
  const seen = new Set();
  for (const text of texts) {
    const mdMatches = text.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/gi);
    for (const m of mdMatches) {
      if (!seen.has(m[1])) {
        seen.add(m[1]);
        urls.push(m[1]);
      }
    }
    const rawMatches = text.matchAll(/https?:\/\/[^\s)"']+\.(?:png|jpg|jpeg|webp|gif|svg)(?:\?[^\s)"']*)?/gi);
    for (const m of rawMatches) {
      if (!seen.has(m[0])) {
        seen.add(m[0]);
        urls.push(m[0]);
      }
    }
  }
  return urls;
}

function hasImageRef(q) {
  return extractImageUrls(q).length > 0 || /!\[|<img/i.test(JSON.stringify(q));
}

function getExtFromUrl(url, contentType = "") {
  const cleanUrl = url.split("?")[0].toLowerCase();
  const extMatch = cleanUrl.match(/\.(png|jpg|jpeg|webp|gif|svg)$/);
  if (extMatch) return extMatch[1];
  if (contentType.includes("jpeg") || contentType.includes("jpg")) return "jpg";
  if (contentType.includes("webp")) return "webp";
  if (contentType.includes("gif")) return "gif";
  if (contentType.includes("svg")) return "svg";
  return "png";
}

function makeCanonicalKey(q) {
  const imgs = extractImageUrls(q);
  const choicesNorm = (q.choices || []).map((c) => normalizeText(c.label)).join("|");
  if (imgs.length > 0) {
    return `${q.category}||IMG||${imgs.join(",")}||${choicesNorm}`;
  }
  return `${q.category}||${normalizeText(q.prompt)}||${choicesNorm}`;
}

async function downloadImage(url, baseName, targetDir = IMAGES_DIR) {
  const initialExt = getExtFromUrl(url);
  const targetPath = path.join(targetDir, `${baseName}.${initialExt}`);
  if (existsSync(targetPath)) {
    return targetPath;
  }

  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} downloading ${url}`);
      }
      const contentType = res.headers.get("content-type") || "";
      const finalExt = getExtFromUrl(url, contentType);
      const finalPath = path.join(targetDir, `${baseName}.${finalExt}`);
      const buffer = Buffer.from(await res.arrayBuffer());
      if (buffer.length === 0) {
        throw new Error(`Empty image downloaded from ${url}`);
      }
      await writeFile(finalPath, buffer);
      return finalPath;
    } catch (err) {
      lastErr = err;
      if (attempt < 3) await new Promise((r) => setTimeout(r, 400 * attempt));
    }
  }
  throw lastErr;
}

function splitIntoNChunks(items, count) {
  const chunks = [];
  const base = Math.floor(items.length / count);
  const rem = items.length % count;
  let offset = 0;
  for (let i = 0; i < count; i++) {
    const size = base + (i < rem ? 1 : 0);
    chunks.push(items.slice(offset, offset + size));
    offset += size;
  }
  return chunks;
}

function chunkIntoFixedGroups(items, sizes) {
  const groups = [];
  let offset = 0;
  for (const size of sizes) {
    groups.push(items.slice(offset, offset + size));
    offset += size;
  }
  if (offset < items.length) {
    groups[groups.length - 1].push(...items.slice(offset));
  }
  return groups;
}

async function prepareDrills() {
  await mkdir(BATCHES_DIR, { recursive: true });
  await mkdir(SOLUTIONS_DIR, { recursive: true });
  await mkdir(IMAGES_DIR, { recursive: true });

  const idx = JSON.parse(await readFile(INDEX_PATH, "utf8"));
  const solvedPkgs = idx.packages.filter((p) => p.hasAnswerKey);

  // Build exact-match lookup from solved packages
  const solvedLookup = new Map();
  for (const meta of solvedPkgs) {
    const pkg = JSON.parse(await readFile(path.join(PACKAGES_DIR, `${meta.slug}.json`), "utf8"));
    for (const q of pkg.questions || []) {
      if (!q.hasKey || !q.keyAnswer || !q.explanation?.trim()) continue;
      if ((q.prompt || "").trim().length < 25 || hasImageRef(q)) continue;
      const key = makeExactKey(q);
      if (!solvedLookup.has(key)) {
        solvedLookup.set(key, {
          sourceSlug: meta.slug,
          category: q.category,
          keyAnswer: q.keyAnswer,
          scores: Object.fromEntries((q.choices || []).map((c) => [c.id, c.score])),
          explanation: q.explanation.trim(),
        });
      }
    }
  }

  const unsolvedDrills = idx.packages.filter((p) => p.kind === "drill" && !p.hasAnswerKey);
  const exactMatches = [];
  const twkPackages = [];
  const tiuTextPackages = [];
  const tkpPackages = [];
  const imgPackages = [];

  for (const meta of unsolvedDrills) {
    const pkg = JSON.parse(await readFile(path.join(PACKAGES_DIR, `${meta.slug}.json`), "utf8"));
    const remainingQuestions = [];

    for (const q of pkg.questions || []) {
      const exact =
        (q.prompt || "").trim().length >= 25 && !hasImageRef(q)
          ? solvedLookup.get(makeExactKey(q))
          : null;

      if (exact && exact.category === q.category) {
        exactMatches.push({
          id: q.id,
          slug: meta.slug,
          number: q.number,
          category: q.category,
          keyAnswer: exact.keyAnswer,
          ...(q.category === "TKP" ? { scores: exact.scores } : {}),
          explanation: exact.explanation,
          sourceSlug: exact.sourceSlug,
        });
      } else {
        const urls = extractImageUrls(q);
        const localImages = [];
        for (let i = 0; i < urls.length; i++) {
          const baseName = `${meta.slug}-q${q.number}-${i + 1}`;
          const localPath = await downloadImage(urls[i], baseName);
          localImages.push(localPath);
        }
        remainingQuestions.push({
          id: q.id,
          slug: meta.slug,
          number: q.number,
          category: q.category,
          topic: q.topic,
          prompt: q.prompt,
          choices: (q.choices || []).map((c) => ({ id: c.id, label: c.label })),
          localImages,
        });
      }
    }

    if (remainingQuestions.length === 0) continue;

    const entry = { meta, questions: remainingQuestions };
    if (meta.hasImages || remainingQuestions.some((q) => q.localImages.length > 0)) {
      imgPackages.push(entry);
    } else if (meta.category === "TWK") {
      twkPackages.push(entry);
    } else if (meta.category === "TIU") {
      tiuTextPackages.push(entry);
    } else if (meta.category === "TKP") {
      tkpPackages.push(entry);
    }
  }

  await writeFile(
    path.join(SOLUTIONS_DIR, "exact-matches.json"),
    JSON.stringify({ batchId: "exact-matches", solutions: exactMatches }, null, 2),
    "utf8"
  );

  const workbooks = [];

  // TWK: 3 batches (9, 8, 8)
  const twkGroups = chunkIntoFixedGroups(twkPackages, [9, 8, 8]);
  twkGroups.forEach((grp, idxNum) => {
    workbooks.push({
      batchId: `drill-twk-${idxNum + 1}`,
      kind: "TWK",
      slugs: grp.map((g) => g.meta.slug),
      questions: grp.flatMap((g) => g.questions),
    });
  });

  // TIU Text: 6 batches (8, 8, 8, 8, 6, 6)
  const tiuGroups = chunkIntoFixedGroups(tiuTextPackages, [8, 8, 8, 8, 6, 6]);
  tiuGroups.forEach((grp, idxNum) => {
    workbooks.push({
      batchId: `drill-tiu-${idxNum + 1}`,
      kind: "TIU",
      slugs: grp.map((g) => g.meta.slug),
      questions: grp.flatMap((g) => g.questions),
    });
  });

  // TKP: 4 batches (8, 8, 7, 7)
  const tkpGroups = chunkIntoFixedGroups(tkpPackages, [8, 8, 7, 7]);
  tkpGroups.forEach((grp, idxNum) => {
    workbooks.push({
      batchId: `drill-tkp-${idxNum + 1}`,
      kind: "TKP",
      slugs: grp.map((g) => g.meta.slug),
      questions: grp.flatMap((g) => g.questions),
    });
  });

  // Image Drills: 2 batches (drill-img-1: first 3; drill-img-2: remaining 2)
  const imgGroups = chunkIntoFixedGroups(imgPackages, [3, 2]);
  imgGroups.forEach((grp, idxNum) => {
    workbooks.push({
      batchId: `drill-img-${idxNum + 1}`,
      kind: "TIU-IMG",
      slugs: grp.map((g) => g.meta.slug),
      questions: grp.flatMap((g) => g.questions),
    });
  });

  for (const wb of workbooks) {
    await writeFile(
      path.join(BATCHES_DIR, `${wb.batchId}.json`),
      JSON.stringify(wb, null, 2),
      "utf8"
    );
  }

  const downloadedFiles = (await readdir(IMAGES_DIR)).length;
  console.log(`Prepared ${workbooks.length} drill workbooks in ${BATCHES_DIR}`);
  console.log(`Exact matches from solved packages: ${exactMatches.length}`);
  console.log(`Downloaded drill images: ${downloadedFiles}`);
  for (const wb of workbooks) {
    console.log(`  - ${wb.batchId}: ${wb.slugs.length} packages, ${wb.questions.length} questions`);
  }
}

async function validateSolutionFile(solutionPath, workbookOverride = null) {
  const solData = JSON.parse(await readFile(solutionPath, "utf8"));
  if (!solData || !Array.isArray(solData.solutions)) {
    return [`${solutionPath}: top-level 'solutions' array is required`];
  }

  const batchId = solData.batchId || path.basename(solutionPath, ".json");
  const workbook =
    workbookOverride || JSON.parse(await readFile(resolveWorkbookPath(batchId), "utf8"));

  const errors = [];
  const expectedById = new Map(workbook.questions.map((q) => [q.id, q]));
  const seenIds = new Set();

  for (const sol of solData.solutions) {
    if (!sol || typeof sol !== "object") {
      errors.push(`${batchId}: non-object solution entry`);
      continue;
    }
    const q = expectedById.get(sol.id);
    if (!q) {
      errors.push(`${batchId}: unknown question id '${sol.id}'`);
      continue;
    }
    if (seenIds.has(sol.id)) {
      errors.push(`${batchId}: duplicate solution for '${sol.id}'`);
      continue;
    }
    seenIds.add(sol.id);

    const validChoiceIds = new Set((q.choices || []).map((c) => c.id));
    const keyAnswer = String(sol.keyAnswer || "").toLowerCase().trim();
    if (!validChoiceIds.has(keyAnswer)) {
      errors.push(`${batchId} (${sol.id}): invalid keyAnswer '${sol.keyAnswer}'`);
    }

    if (q.category === "TKP") {
      const scores = sol.scores;
      if (!scores || typeof scores !== "object") {
        errors.push(`${batchId} (${sol.id}): TKP question requires 'scores' object`);
      } else {
        const vals = [];
        let missingChoice = false;
        for (const cid of validChoiceIds) {
          const v = scores[cid];
          if (typeof v !== "number") {
            missingChoice = true;
          } else {
            vals.push(v);
          }
        }
        if (missingChoice) {
          errors.push(`${batchId} (${sol.id}): 'scores' missing one or more choice IDs`);
        } else {
          const sorted = [...vals].sort((a, b) => a - b);
          const isExactPerm =
            sorted.length === 5 && sorted.every((val, idx) => val === idx + 1);
          if (!isExactPerm) {
            errors.push(`${batchId} (${sol.id}): TKP scores must be permutation of 1..5, got [${vals.join(",")}]`);
          }
          if (scores[keyAnswer] !== 5) {
            errors.push(`${batchId} (${sol.id}): keyAnswer '${keyAnswer}' must have score 5`);
          }
        }
      }
    }

    const exp = String(sol.explanation || "").trim();
    if (exp.length < 15) {
      errors.push(`${batchId} (${sol.id}): explanation too short (<15 chars)`);
    }
  }

  for (const id of expectedById.keys()) {
    if (!seenIds.has(id)) {
      errors.push(`${batchId}: missing solution for '${id}'`);
    }
  }

  return errors;
}

async function runValidate(argPath) {
  if (!argPath) {
    console.error("Usage: node scripts/extra-batch-tools.mjs validate <solutionJsonPath>");
    process.exit(1);
  }
  const absPath = path.resolve(argPath);
  const errors = await validateSolutionFile(absPath);
  if (errors.length > 0) {
    console.error(`VALIDATION FAILED (${errors.length} error(s)):`);
    for (const err of errors.slice(0, 25)) console.error(`  - ${err}`);
    if (errors.length > 25) console.error(`  ...and ${errors.length - 25} more.`);
    process.exit(1);
  }
  const solData = JSON.parse(await readFile(absPath, "utf8"));
  console.log(`VALIDATED OK: ${absPath} (${solData.solutions.length} solutions)`);
}

async function applySolutionDirectory(solutionsDir, aliasMap = {}) {
  const solutionFiles = (await readdir(solutionsDir))
    .filter((f) => f.endsWith(".json"))
    .sort();

  const solutionsByQuestionId = new Map();
  let validatedBatches = 0;

  for (const file of solutionFiles) {
    const fullPath = path.join(solutionsDir, file);
    const data = JSON.parse(await readFile(fullPath, "utf8"));

    if (file !== "exact-matches.json") {
      const errs = await validateSolutionFile(fullPath);
      if (errs.length > 0) {
        console.error(`Aborting apply: validation failed for ${file}:`);
        for (const e of errs.slice(0, 20)) console.error(`  - ${e}`);
        process.exit(1);
      }
      validatedBatches++;
    }

    for (const sol of data.solutions || []) {
      solutionsByQuestionId.set(sol.id, sol);
      for (const aliasId of aliasMap[sol.id] || []) {
        solutionsByQuestionId.set(aliasId, { ...sol, id: aliasId });
      }
    }
  }

  const idx = JSON.parse(await readFile(INDEX_PATH, "utf8"));
  let updatedPackages = 0;
  let updatedQuestions = 0;

  for (const meta of idx.packages) {
    const pkgPath = path.join(PACKAGES_DIR, `${meta.slug}.json`);
    const pkg = JSON.parse(await readFile(pkgPath, "utf8"));
    let changed = false;

    for (const q of pkg.questions || []) {
      const sol = solutionsByQuestionId.get(q.id);
      if (!sol) continue;

      const keyAnswer = String(sol.keyAnswer).toLowerCase().trim();
      for (const c of q.choices || []) {
        if (q.category === "TKP") {
          c.score = sol.scores[c.id];
        } else {
          c.score = c.id === keyAnswer ? 5 : 0;
        }
      }
      q.keyAnswer = keyAnswer;
      q.hasKey = true;
      q.explanation = String(sol.explanation).trim();
      changed = true;
      updatedQuestions++;
    }

    if (changed) {
      pkg.meta.hasAnswerKey = pkg.questions.every((q) => q.hasKey === true);
      pkg.meta.hasExplanation = pkg.questions.every(
        (q) => typeof q.explanation === "string" && q.explanation.trim().length > 0
      );
      await writeFile(pkgPath, JSON.stringify(pkg), "utf8");
      updatedPackages++;
    }
  }

  let withAnswerKeyCount = 0;
  for (let i = 0; i < idx.packages.length; i++) {
    const pkgPath = path.join(PACKAGES_DIR, `${idx.packages[i].slug}.json`);
    const pkg = JSON.parse(await readFile(pkgPath, "utf8"));
    idx.packages[i].hasAnswerKey = Boolean(pkg.meta.hasAnswerKey);
    idx.packages[i].hasExplanation = Boolean(pkg.meta.hasExplanation);
    if (idx.packages[i].hasAnswerKey) withAnswerKeyCount++;
  }

  idx.stats.withAnswerKeyCount = withAnswerKeyCount;
  idx.generatedAt = new Date().toISOString();
  await writeFile(INDEX_PATH, JSON.stringify(idx), "utf8");

  console.log(
    `Applied ${updatedQuestions} question solutions across ${updatedPackages} packages (${validatedBatches} validated batch files).`
  );
  await runAudit();
}

async function applySolutions() {
  await applySolutionDirectory(SOLUTIONS_DIR);
}

async function prepareTryouts() {
  await mkdir(TRYOUT_BATCHES_DIR, { recursive: true });
  await mkdir(TRYOUT_SOLUTIONS_DIR, { recursive: true });
  await mkdir(TRYOUT_IMAGES_DIR, { recursive: true });

  const idx = JSON.parse(await readFile(INDEX_PATH, "utf8"));
  const solvedPkgs = idx.packages.filter((p) => p.hasAnswerKey);

  const solvedLookup = new Map();
  for (const meta of solvedPkgs) {
    const pkg = JSON.parse(await readFile(path.join(PACKAGES_DIR, `${meta.slug}.json`), "utf8"));
    for (const q of pkg.questions || []) {
      if (!q.hasKey || !q.keyAnswer || !q.explanation?.trim()) continue;
      if (!hasImageRef(q) && (q.prompt || "").trim().length < 25) continue;
      const key = makeCanonicalKey(q);
      if (!solvedLookup.has(key)) {
        solvedLookup.set(key, {
          sourceSlug: meta.slug,
          category: q.category,
          keyAnswer: q.keyAnswer,
          scores: Object.fromEntries((q.choices || []).map((c) => [c.id, c.score])),
          explanation: q.explanation.trim(),
        });
      }
    }
  }

  const unsolvedTryouts = idx.packages.filter((p) => p.kind === "tryout" && !p.hasAnswerKey);
  const exactMatches = [];
  const canonicalByKey = new Map();
  const twkCanonical = [];
  const tiuTextCanonical = [];
  const tkpCanonical = [];
  const tiuImgCanonical = [];
  const uniqueImgUrls = new Map();

  for (const meta of unsolvedTryouts) {
    const pkg = JSON.parse(await readFile(path.join(PACKAGES_DIR, `${meta.slug}.json`), "utf8"));
    for (const q of pkg.questions || []) {
      const key = makeCanonicalKey(q);
      const exact = (hasImageRef(q) || (q.prompt || "").trim().length >= 25) ? solvedLookup.get(key) : null;
      if (exact && exact.category === q.category) {
        exactMatches.push({
          id: q.id,
          slug: meta.slug,
          number: q.number,
          category: q.category,
          keyAnswer: exact.keyAnswer,
          ...(q.category === "TKP" ? { scores: exact.scores } : {}),
          explanation: exact.explanation,
          sourceSlug: exact.sourceSlug,
        });
        continue;
      }

      if (canonicalByKey.has(key)) {
        canonicalByKey.get(key).aliasIds.push(q.id);
        continue;
      }

      const urls = extractImageUrls(q);
      for (const u of urls) {
        if (!uniqueImgUrls.has(u)) {
          uniqueImgUrls.set(u, `img-${String(uniqueImgUrls.size + 1).padStart(4, "0")}`);
        }
      }

      const canonicalItem = {
        id: q.id,
        slug: meta.slug,
        number: q.number,
        category: q.category,
        topic: q.topic,
        prompt: q.prompt,
        choices: (q.choices || []).map((c) => ({ id: c.id, label: c.label })),
        imageUrls: urls,
        localImages: [],
        aliasIds: [],
      };
      canonicalByKey.set(key, canonicalItem);

      if (urls.length > 0) {
        tiuImgCanonical.push(canonicalItem);
      } else if (q.category === "TWK") {
        twkCanonical.push(canonicalItem);
      } else if (q.category === "TIU") {
        tiuTextCanonical.push(canonicalItem);
      } else if (q.category === "TKP") {
        tkpCanonical.push(canonicalItem);
      }
    }
  }

  // Concurrent download of all unique Try Out images
  const urlEntries = [...uniqueImgUrls.entries()];
  const downloadedByUrl = new Map();
  let cursor = 0;
  const concurrency = 12;
  async function worker() {
    while (cursor < urlEntries.length) {
      const idxNow = cursor++;
      const [url, baseName] = urlEntries[idxNow];
      const localPath = await downloadImage(url, baseName, TRYOUT_IMAGES_DIR);
      downloadedByUrl.set(url, localPath);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  for (const item of tiuImgCanonical) {
    item.localImages = item.imageUrls.map((u) => downloadedByUrl.get(u));
    delete item.imageUrls;
  }
  for (const list of [twkCanonical, tiuTextCanonical, tkpCanonical]) {
    for (const item of list) delete item.imageUrls;
  }

  await writeFile(
    path.join(TRYOUT_SOLUTIONS_DIR, "exact-matches.json"),
    JSON.stringify({ batchId: "exact-matches", solutions: exactMatches }, null, 2),
    "utf8"
  );

  const aliases = {};
  const workbooks = [];
  const specs = [
    { prefix: "to-twk", kind: "TWK", items: twkCanonical, count: 16 },
    { prefix: "to-tiu", kind: "TIU", items: tiuTextCanonical, count: 18 },
    { prefix: "to-tkp", kind: "TKP", items: tkpCanonical, count: 23 },
    { prefix: "to-img", kind: "TIU-IMG", items: tiuImgCanonical, count: 13 },
  ];

  for (const spec of specs) {
    const chunks = splitIntoNChunks(spec.items, spec.count);
    chunks.forEach((chunk, i) => {
      const batchId = `${spec.prefix}-${String(i + 1).padStart(2, "0")}`;
      for (const item of chunk) {
        if (item.aliasIds.length > 0) aliases[item.id] = item.aliasIds;
      }
      workbooks.push({
        batchId,
        kind: spec.kind,
        questions: chunk.map((item) => ({
          id: item.id,
          slug: item.slug,
          number: item.number,
          category: item.category,
          topic: item.topic,
          prompt: item.prompt,
          choices: item.choices,
          localImages: item.localImages,
        })),
      });
    });
  }

  for (const wb of workbooks) {
    await writeFile(
      path.join(TRYOUT_BATCHES_DIR, `${wb.batchId}.json`),
      JSON.stringify(wb, null, 2),
      "utf8"
    );
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    unsolvedTryouts: unsolvedTryouts.length,
    exactMatches: exactMatches.length,
    canonicalQuestions: workbooks.reduce((s, w) => s + w.questions.length, 0),
    downloadedImages: urlEntries.length,
    aliases,
    batches: workbooks.map((w) => ({
      batchId: w.batchId,
      kind: w.kind,
      questionCount: w.questions.length,
    })),
  };
  await writeFile(TRYOUT_MANIFEST_PATH, JSON.stringify(manifest, null, 2), "utf8");

  console.log(`Prepared ${workbooks.length} tryout workbooks in ${TRYOUT_BATCHES_DIR}`);
  console.log(`Exact matches: ${exactMatches.length}, Canonical: ${manifest.canonicalQuestions}, Images: ${urlEntries.length}`);
}

async function statusTryouts() {
  const manifest = JSON.parse(await readFile(TRYOUT_MANIFEST_PATH, "utf8"));
  const done = [];
  const pending = [];
  const invalid = [];

  for (const b of manifest.batches) {
    const solPath = path.join(TRYOUT_SOLUTIONS_DIR, `${b.batchId}.json`);
    if (!existsSync(solPath)) {
      pending.push(b.batchId);
      continue;
    }
    try {
      const errs = await validateSolutionFile(solPath);
      if (errs.length === 0) {
        done.push(b.batchId);
      } else {
        invalid.push({ batchId: b.batchId, errorCount: errs.length, sample: errs[0] });
      }
    } catch (err) {
      invalid.push({ batchId: b.batchId, errorCount: 1, sample: err.message });
    }
  }

  console.log("=== TRYOUT BATCH STATUS ===");
  console.log({
    totalBatches: manifest.batches.length,
    done: done.length,
    pending: pending.length,
    invalid: invalid.length,
  });
  if (pending.length > 0) console.log("Pending:", pending.join(", "));
  if (invalid.length > 0) console.log("Invalid:", JSON.stringify(invalid, null, 2));
}

async function applyTryouts() {
  const manifest = JSON.parse(await readFile(TRYOUT_MANIFEST_PATH, "utf8"));
  await applySolutionDirectory(TRYOUT_SOLUTIONS_DIR, manifest.aliases || {});
}

async function runAudit() {
  const idx = JSON.parse(await readFile(INDEX_PATH, "utf8"));
  const errors = [];
  const sourceWarnings = [];
  let drillsWithKey = 0;
  let drillsTotal = 0;
  let tryoutsWithKey = 0;
  let tryoutsTotal = 0;
  let totalWithKey = 0;
  let totalQuestions = 0;
  let keyedQuestions = 0;
  let explainedQuestions = 0;

  for (const meta of idx.packages) {
    if (meta.kind === "drill") drillsTotal++;
    else tryoutsTotal++;

    const pkgPath = path.join(PACKAGES_DIR, `${meta.slug}.json`);
    const pkg = JSON.parse(await readFile(pkgPath, "utf8"));

    if (pkg.meta.hasAnswerKey !== meta.hasAnswerKey) {
      errors.push(`${meta.slug}: index.hasAnswerKey (${meta.hasAnswerKey}) !== pkg.meta.hasAnswerKey (${pkg.meta.hasAnswerKey})`);
    }

    const targetBucket = meta.kind === "drill" ? errors : sourceWarnings;

    for (const q of pkg.questions || []) {
      totalQuestions++;
      if (q.hasKey) keyedQuestions++;
      if (q.explanation && q.explanation.trim().length > 0) explainedQuestions++;

      if (meta.hasAnswerKey) {
        const targetBucket = KNOWN_SOURCE_QUIRKS.has(q.id) ? sourceWarnings : errors;
        if (!q.hasKey) errors.push(`${meta.slug} (${q.id}): hasKey is false inside keyed package`);
        if (!q.explanation || !q.explanation.trim()) {
          targetBucket.push(`${meta.slug} (${q.id}): missing explanation`);
        }
        if (q.category === "TKP") {
          const scores = (q.choices || []).map((c) => c.score).sort((a, b) => a - b);
          if (scores.length !== 5 || !scores.every((v, i) => v === i + 1)) {
            targetBucket.push(`${meta.slug} (${q.id}): invalid TKP scores [${scores.join(",")}]`);
          }
        } else {
          const fives = (q.choices || []).filter((c) => c.score === 5).length;
          if (fives !== 1) errors.push(`${meta.slug} (${q.id}): expected 1 choice with score=5, got ${fives}`);
        }
      }
    }

    if (meta.hasAnswerKey) {
      totalWithKey++;
      if (meta.kind === "drill") drillsWithKey++;
      else tryoutsWithKey++;
    }
  }

  if (idx.stats.withAnswerKeyCount !== totalWithKey) {
    errors.push(`index.stats.withAnswerKeyCount (${idx.stats.withAnswerKeyCount}) !== ${totalWithKey}`);
  }

  console.log("=== EXTRA AUDIT ===");
  console.log({
    totalPackages: idx.packages.length,
    totalWithKey,
    drillsWithKey: `${drillsWithKey}/${drillsTotal}`,
    tryoutsWithKey: `${tryoutsWithKey}/${tryoutsTotal}`,
    totalQuestions,
    keyedQuestions,
    explainedQuestions,
    errorCount: errors.length,
    sourceWarningCount: sourceWarnings.length,
  });

  if (sourceWarnings.length > 0) {
    console.log("Pre-existing source warnings (untouched tryouts):");
    for (const w of sourceWarnings.slice(0, 10)) console.log(`  ~ ${w}`);
  }

  if (errors.length > 0) {
    for (const e of errors.slice(0, 20)) console.error(`  - ${e}`);
    process.exit(1);
  }
}

const [, , cmd, arg] = process.argv;
if (cmd === "prepare-drills") {
  await prepareDrills();
} else if (cmd === "prepare-tryouts") {
  await prepareTryouts();
} else if (cmd === "status-tryouts") {
  await statusTryouts();
} else if (cmd === "validate") {
  await runValidate(arg);
} else if (cmd === "apply") {
  await applySolutions();
} else if (cmd === "apply-tryouts") {
  await applyTryouts();
} else if (cmd === "audit") {
  await runAudit();
} else {
  console.error("Commands: prepare-drills | prepare-tryouts | status-tryouts | validate <file> | apply | apply-tryouts | audit");
  process.exit(1);
}
