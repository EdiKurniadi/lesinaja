/**
 * Modul Registri Kode Akses Try Out dan Drill LesinAja
 * Format aturan kode: [JUDUL/KATEGORI][4 KARAKTER RANDOM ALFANUMERIK KAPITAL]
 * Contoh: MINITOTWKHF67
 */

export const MASTER_ACCESS_CODES: string[] = ["LESINAJASUPER", "LESINAJA2026"];

export const EXTRA_ACCESS_CODES: string[] = ["EXTRALESINAJA2026"];

export const PACKAGE_ACCESS_CODES: Record<string, string> = {
  // === FULL TRY OUT ===
  "tryout-new-casn-1": "TOCASN1NIPSQUAD",
  "tryout-new-casn-2": "TOCASN2NIPSQUAD",
  "tryout-new-casn-3": "TOCASN3NIPSQUAD",
  "tryout-new-casn-4": "TOCASN4NIPSQUAD",

  // === MINI TRY OUT TIU, TWK, TKP ===
  "mini-tiu-kedinasan": "MINITOTIU1KD92",
  "mini-tiu-pemantapan": "MINITOTIU2PM56",
  "mini-tiu-lanjutan": "MINITOTIU3LJ81",
  "mini-tiu-skd-casn": "MINITIUSKD4K82",
  "mini-tiu-skd-casn-2": "MINITIUSKD2M73",
  "mini-tiu-skd-casn-3": "MINITIUSKD3V85",
  "mini-tiu-skd-casn-4": "MINITIUSKD4P29",
  "mini-tiu-new-casn": "MTTIUNIPSQUAD",
  "mini-tiu-new-casn-paket-2": "MTTIU2NIPSQUAD",
  "mini-twk-kebangsaan": "MTTWKNIPSQUAD",
  "mini-tkp-karakteristik": "MTTKPNIPSQUAD",
  "mini-twk-tkp": "MTTWKTKPNIPSQUAD",

  // === DRILL TWK ===
  "twk-pancasila-1": "TWKPANCASILA1AB72",
  "twk-pancasila-2": "TWKPANCASILA2CD49",
  "twk-uud-1945-1": "TWKUUD19451EF83",
  "twk-uud-1945-2": "TWKUUD19452GH15",
  "twk-nkri-dan-bhinneka-1": "TWKNKRIBHINNEKA1JK64",
  "twk-nkri-dan-bhinneka-2": "TWKNKRIBHINNEKA2LM27",
  "twk-pilar-negara-1": "TWKPILARNEGARA1PN55",
  "twk-pilar-negara-2": "TWKPILARNEGARA2AB81",
  "twk-pilar-negara-3": "TWKPILARNEGARA3CD64",
  "twk-pilar-negara-4": "TWKPILARNEGARA4EF92",
  "twk-bahasa-indonesia-1": "TWKBAHASAINDONESIA1KL88",
  "twk-bahasa-indonesia-2": "TWKBAHASAINDONESIA2MN45",
  "twk-bahasa-indonesia-3": "TWKBAHASAINDONESIA3PQ92",
  "twk-bahasa-indonesia-4": "TWKBAHASAINDONESIA4RS37",
  "twk-nasionalisme-1": "TWKNASIONALISME1NP51",
  "twk-nasionalisme-2": "TWKNASIONALISME2QR93",
  "twk-nasionalisme-3": "TWKNASIONALISME3ST36",
  "twk-nasionalisme-4": "TWKNASIONALISME4UV78",
  "twk-nasionalisme-5": "TWKNASIONALISME5WX42",
  "twk-integritas-1": "TWKINTEGRITAS1ZA19",
  "twk-integritas-2": "TWKINTEGRITAS2BC84",
  "twk-integritas-3": "TWKINTEGRITAS3DE57",
  "twk-integritas-4": "TWKINTEGRITAS4FG23",
  "twk-integritas-5": "TWKINTEGRITAS5HJ96",
  "twk-bela-negara-1": "TWKBELANEGARA1KL38",
  "twk-bela-negara-2": "TWKBELANEGARA2MN71",
  "twk-bela-negara-3": "TWKBELANEGARA3PQ45",
  "twk-bela-negara-4": "TWKBELANEGARA4RS82",
  "twk-bela-negara-5": "TWKBELANEGARA5TU16",

  // === DRILL TIU ===
  "tiu-aritmatika-sosial-1": "TIUARITMATIKA1MN72",
  "tiu-aritmatika-sosial-2": "TIUARITMATIKA2PQ38",
  "tiu-aritmatika-sosial-3": "TIUARITMATIKA3RS64",
  "tiu-aritmatika-sosial-4": "TIUARITMATIKA4TU91",
  "tiu-aritmatika-sosial-5": "TIUARITMATIKA5VW45",
  "tiu-perbandingan-1": "TIUPERBANDINGAN1XY83",
  "tiu-perbandingan-2": "TIUPERBANDINGAN2ZA49",
  "tiu-perbandingan-3": "TIUPERBANDINGAN3BC27",
  "tiu-perbandingan-4": "TIUPERBANDINGAN4DE65",
  "tiu-perbandingan-5": "TIUPERBANDINGAN5FG14",
  "tiu-pemodelan-matematika-1": "TIUPEMODELAN1JK74",
  "tiu-pemodelan-matematika-2": "TIUPEMODELAN2LM38",
  "tiu-pemodelan-matematika-3": "TIUPEMODELAN3NP62",
  "tiu-pemodelan-matematika-4": "TIUPEMODELAN4QR85",
  "tiu-pemodelan-matematika-5": "TIUPEMODELAN5ST19",
  "tiu-pemodelan-matematika-6": "TIUPEMODELAN6UV47",
  "tiu-statistika-1": "TIUSTATISTIKA1WX29",
  "tiu-statistika-2": "TIUSTATISTIKA2YZ64",
  "tiu-geometri-1": "TIUGEOMETRI1AB53",
  "tiu-geometri-2": "TIUGEOMETRI2CD87",
  "tiu-kombinatorika-dan-peluang-1": "TIUKOMBINATORIKA1EF41",
  "tiu-kombinatorika-dan-peluang-2": "TIUKOMBINATORIKA2GH96",
  "tiu-pecahan-desimal-dan-persen-1": "TIUPECAHAN1JK35",
  "tiu-pecahan-desimal-dan-persen-2": "TIUPECAHAN2LM78",
  "tiu-pecahan-desimal-dan-persen-3": "TIUPECAHAN3NP42",
  "tiu-pecahan-desimal-dan-persen-4": "TIUPECAHAN4QR69",
  "tiu-pecahan-desimal-dan-persen-5": "TIUPECAHAN5ST84",
  "tiu-pola-angka-1": "TIUPOLAANGKA1AB48",
  "tiu-pola-angka-2": "TIUPOLAANGKA2CD73",
  "tiu-pola-angka-3": "TIUPOLAANGKA3EF29",
  "tiu-pola-angka-4": "TIUPOLAANGKA4GH64",
  "tiu-pola-angka-5": "TIUPOLAANGKA5JK91",
  "tiu-silogisme-1": "TIUSILOGISME1AB47",
  "tiu-silogisme-2": "TIUSILOGISME2CD83",
  "tiu-silogisme-3": "TIUSILOGISME3EF29",
  "tiu-silogisme-4": "TIUSILOGISME4GH65",
  "tiu-silogisme-5": "TIUSILOGISME5JK91",
  "tiu-penalaran-analitis-1": "TIUANALITIK1MN52",
  "tiu-penalaran-analitis-2": "TIUANALITIK2PQ86",
  "tiu-penalaran-analitis-3": "TIUANALITIK3RS39",
  "tiu-penalaran-analitis-4": "TIUANALITIK4TU74",
  "tiu-penalaran-analitis-5": "TIUANALITIK5VW18",
  "tiu-campuran-1": "TIUCAMPURAN1NX25",

  // === DRILL TKP ===
  "tkp-pelayanan-publik-1": "TKPPELAYANANPUBLIK1MN39",
  "tkp-pelayanan-publik-2": "TKPPELAYANANPUBLIK2PQ81",
  "tkp-pelayanan-publik-3": "TKPPELAYANANPUBLIK3RS54",
  "tkp-pelayanan-publik-4": "TKPPELAYANANPUBLIK4TU26",
  "tkp-pelayanan-publik-5": "TKPPELAYANANPUBLIK5VW68",
  "tkp-profesionalisme-1": "TKPPROFESIONALISME1XY17",
  "tkp-profesionalisme-2": "TKPPROFESIONALISME2ZA43",
  "tkp-profesionalisme-3": "TKPPROFESIONALISME3BC98",
  "tkp-profesionalisme-4": "TKPPROFESIONALISME4DE65",
  "tkp-profesionalisme-5": "TKPPROFESIONALISME5FG32",
  "tkp-jejaring-kerja-1": "TKPJEJARINGKERJA1HJ79",
  "tkp-jejaring-kerja-2": "TKPJEJARINGKERJA2KL41",
  "tkp-jejaring-kerja-3": "TKPJEJARINGKERJA3MN86",
  "tkp-jejaring-kerja-4": "TKPJEJARINGKERJA4PQ29",
  "tkp-jejaring-kerja-5": "TKPJEJARINGKERJA5RS73",
  "tkp-teknologi-informasi-1": "TKPTEKNOLOGIINFORMASI1TU35",
  "tkp-teknologi-informasi-2": "TKPTEKNOLOGIINFORMASI2VW82",
  "tkp-teknologi-informasi-3": "TKPTEKNOLOGIINFORMASI3XY64",
  "tkp-teknologi-informasi-4": "TKPTEKNOLOGIINFORMASI4ZA18",
  "tkp-teknologi-informasi-5": "TKPTEKNOLOGIINFORMASI5BC57",
  "tkp-sosial-budaya-1": "TKPSOSIALBUDAYA1DE91",
  "tkp-sosial-budaya-2": "TKPSOSIALBUDAYA2FG46",
  "tkp-sosial-budaya-3": "TKPSOSIALBUDAYA3HJ83",
  "tkp-sosial-budaya-4": "TKPSOSIALBUDAYA4KL25",
  "tkp-sosial-budaya-5": "TKPSOSIALBUDAYA5MN69",
};

export const UJIAN_PACKAGE_ACCESS_CODES: Record<string, string> = {
  "ujian-ipa-ekosistem-tata-surya": "UJIANIPA2026",
};

export const BUNDLE_ACCESS_CODES: Record<string, string[]> = {
  MOGAJADIPNS: [
    "tryout-new-casn-1",
    ...Object.keys(PACKAGE_ACCESS_CODES).filter((packageId) => packageId.startsWith("tiu-")),
  ],
};

export function normalizeAccessCode(input: string): string {
  return input.trim().replace(/\s+/g, "").toUpperCase();
}

export function isMasterAccessCode(input: string): boolean {
  const normalized = normalizeAccessCode(input);
  return MASTER_ACCESS_CODES.includes(normalized);
}

export function validateExtraAccessCode(input: string): boolean {
  const normalized = normalizeAccessCode(input);
  if (!normalized) return false;
  if (isMasterAccessCode(normalized)) return true;
  return EXTRA_ACCESS_CODES.includes(normalized);
}

export function getBundlePackageIds(input: string): string[] {
  const normalized = normalizeAccessCode(input);
  if (!normalized) return [];
  return BUNDLE_ACCESS_CODES[normalized] ?? [];
}

export function getPackageAccessCode(packageId: string): string | undefined {
  return (
    PACKAGE_ACCESS_CODES[packageId] ?? UJIAN_PACKAGE_ACCESS_CODES[packageId]
  );
}

export function validatePackageAccessCode(packageId: string, input: string): boolean {
  const normalized = normalizeAccessCode(input);
  if (!normalized) return false;
  if (isMasterAccessCode(normalized)) return true;
  if (getBundlePackageIds(normalized).includes(packageId)) return true;
  const expected = getPackageAccessCode(packageId);
  return Boolean(expected && normalized === expected);
}

export function getUnlockedPackageIdsForAccessCode(packageId: string, input: string): string[] {
  if (!validatePackageAccessCode(packageId, input)) return [];
  const bundleIds = getBundlePackageIds(input);
  if (bundleIds.includes(packageId)) {
    return Array.from(new Set(bundleIds));
  }
  return [packageId];
}
