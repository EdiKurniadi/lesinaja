import test from "node:test";
import assert from "node:assert/strict";
import {
  BUNDLE_ACCESS_CODES,
  EXTRA_ACCESS_CODES,
  MASTER_ACCESS_CODES,
  PACKAGE_ACCESS_CODES,
  getBundlePackageIds,
  getPackageAccessCode,
  getUnlockedPackageIdsForAccessCode,
  isMasterAccessCode,
  normalizeAccessCode,
  validateExtraAccessCode,
  validatePackageAccessCode,
} from "../lib/access-codes";
import { ALL_TRYOUT_PACKAGES, DRILL_PACKAGES } from "../lib/content";

test("seluruh paket tryout dan drill memiliki kode akses terdaftar", () => {
  assert.equal(ALL_TRYOUT_PACKAGES.length, 16);
  assert.equal(DRILL_PACKAGES.length, 97);

  for (const pkg of ALL_TRYOUT_PACKAGES) {
    const code = getPackageAccessCode(pkg.id);
    assert.ok(code, `Paket tryout ${pkg.id} tidak memiliki kode akses`);
    assert.match(code, /^[A-Z0-9]{5,30}$/, `Format kode ${code} tidak valid`);
  }

  for (const pkg of DRILL_PACKAGES) {
    const code = getPackageAccessCode(pkg.id);
    assert.ok(code, `Paket drill ${pkg.id} tidak memiliki kode akses`);
    assert.match(code, /^[A-Z0-9]{5,35}$/, `Format kode ${code} tidak valid`);
  }

  for (const removedId of [
    "tiu-kemampuan-verbal-1",
    "tiu-kemampuan-verbal-2",
    "tiu-kemampuan-numerik-1",
    "tiu-kemampuan-numerik-2",
    "tiu-deret-dan-pola-1",
    "tiu-deret-dan-pola-2",
    "tiu-logika-analitis-1",
    "tiu-logika-analitis-2",
  ]) {
    assert.equal(getPackageAccessCode(removedId), undefined);
  }

  assert.equal(Object.keys(PACKAGE_ACCESS_CODES).length, 113);
});

test("kode akses Drill Pola Angka sesuai spesifikasi", () => {
  const codes: Record<string, string> = {
    "tiu-pola-angka-1": "TIUPOLAANGKA1AB48",
    "tiu-pola-angka-2": "TIUPOLAANGKA2CD73",
    "tiu-pola-angka-3": "TIUPOLAANGKA3EF29",
    "tiu-pola-angka-4": "TIUPOLAANGKA4GH64",
    "tiu-pola-angka-5": "TIUPOLAANGKA5JK91",
  };
  for (const [id, code] of Object.entries(codes)) {
    assert.equal(getPackageAccessCode(id), code);
    assert.equal(validatePackageAccessCode(id, code), true);
    assert.equal(validatePackageAccessCode(id, code.toLowerCase()), true);
    assert.equal(validatePackageAccessCode(id, `  ${code.toLowerCase()}  `), true);
    assert.equal(validatePackageAccessCode(id, "SALAHKODE88"), false);
  }
});

test("kode akses Drill Penalaran Analitis sesuai spesifikasi", () => {
  const codes: Record<string, string> = {
    "tiu-penalaran-analitis-1": "TIUANALITIK1MN52",
    "tiu-penalaran-analitis-2": "TIUANALITIK2PQ86",
    "tiu-penalaran-analitis-3": "TIUANALITIK3RS39",
    "tiu-penalaran-analitis-4": "TIUANALITIK4TU74",
    "tiu-penalaran-analitis-5": "TIUANALITIK5VW18",
  };
  for (const [id, code] of Object.entries(codes)) {
    assert.equal(getPackageAccessCode(id), code);
    assert.equal(validatePackageAccessCode(id, code), true);
    assert.equal(validatePackageAccessCode(id, code.toLowerCase()), true);
    assert.equal(validatePackageAccessCode(id, `  ${code.toLowerCase()}  `), true);
    assert.equal(validatePackageAccessCode(id, "SALAHKODE88"), false);
  }
});

test("kode akses Drill Silogisme sesuai spesifikasi", () => {
  const codes: Record<string, string> = {
    "tiu-silogisme-1": "TIUSILOGISME1AB47",
    "tiu-silogisme-2": "TIUSILOGISME2CD83",
    "tiu-silogisme-3": "TIUSILOGISME3EF29",
    "tiu-silogisme-4": "TIUSILOGISME4GH65",
    "tiu-silogisme-5": "TIUSILOGISME5JK91",
  };
  for (const [id, code] of Object.entries(codes)) {
    assert.equal(getPackageAccessCode(id), code);
    assert.equal(validatePackageAccessCode(id, code), true);
    assert.equal(validatePackageAccessCode(id, code.toLowerCase()), true);
    assert.equal(validatePackageAccessCode(id, `  ${code.toLowerCase()}  `), true);
    assert.equal(validatePackageAccessCode(id, "SALAHKODE88"), false);
  }
});

test("kode akses Drill Pecahan, Desimal & Persen sesuai spesifikasi", () => {
  const codes: Record<string, string> = {
    "tiu-pecahan-desimal-dan-persen-1": "TIUPECAHAN1JK35",
    "tiu-pecahan-desimal-dan-persen-2": "TIUPECAHAN2LM78",
    "tiu-pecahan-desimal-dan-persen-3": "TIUPECAHAN3NP42",
    "tiu-pecahan-desimal-dan-persen-4": "TIUPECAHAN4QR69",
    "tiu-pecahan-desimal-dan-persen-5": "TIUPECAHAN5ST84",
  };
  for (const [id, code] of Object.entries(codes)) {
    assert.equal(getPackageAccessCode(id), code);
    assert.equal(validatePackageAccessCode(id, code), true);
    assert.equal(validatePackageAccessCode(id, code.toLowerCase()), true);
    assert.equal(validatePackageAccessCode(id, `  ${code.toLowerCase()}  `), true);
    assert.equal(validatePackageAccessCode(id, "SALAHKODE88"), false);
  }
});

test("kode akses Drill Statistika, Geometri, dan Kombinatorika & Peluang sesuai spesifikasi", () => {
  const codes: Record<string, string> = {
    "tiu-statistika-1": "TIUSTATISTIKA1WX29",
    "tiu-statistika-2": "TIUSTATISTIKA2YZ64",
    "tiu-geometri-1": "TIUGEOMETRI1AB53",
    "tiu-geometri-2": "TIUGEOMETRI2CD87",
    "tiu-kombinatorika-dan-peluang-1": "TIUKOMBINATORIKA1EF41",
    "tiu-kombinatorika-dan-peluang-2": "TIUKOMBINATORIKA2GH96",
  };
  for (const [id, code] of Object.entries(codes)) {
    assert.equal(getPackageAccessCode(id), code);
    assert.equal(validatePackageAccessCode(id, code), true);
    assert.equal(validatePackageAccessCode(id, code.toLowerCase()), true);
    assert.equal(validatePackageAccessCode(id, `  ${code.toLowerCase()}  `), true);
    assert.equal(validatePackageAccessCode(id, "SALAHKODE88"), false);
  }
});

test("kode akses Drill Pemodelan Matematika sesuai spesifikasi", () => {
  const codes: Record<string, string> = {
    "tiu-pemodelan-matematika-1": "TIUPEMODELAN1JK74",
    "tiu-pemodelan-matematika-2": "TIUPEMODELAN2LM38",
    "tiu-pemodelan-matematika-3": "TIUPEMODELAN3NP62",
    "tiu-pemodelan-matematika-4": "TIUPEMODELAN4QR85",
    "tiu-pemodelan-matematika-5": "TIUPEMODELAN5ST19",
    "tiu-pemodelan-matematika-6": "TIUPEMODELAN6UV47",
  };
  for (const [id, code] of Object.entries(codes)) {
    assert.equal(getPackageAccessCode(id), code);
    assert.equal(validatePackageAccessCode(id, code), true);
    assert.equal(validatePackageAccessCode(id, code.toLowerCase()), true);
    assert.equal(validatePackageAccessCode(id, `  ${code.toLowerCase()}  `), true);
    assert.equal(validatePackageAccessCode(id, "SALAHKODE88"), false);
  }
});

test("kode akses Drill Perbandingan sesuai spesifikasi", () => {
  const codes: Record<string, string> = {
    "tiu-perbandingan-1": "TIUPERBANDINGAN1XY83",
    "tiu-perbandingan-2": "TIUPERBANDINGAN2ZA49",
    "tiu-perbandingan-3": "TIUPERBANDINGAN3BC27",
    "tiu-perbandingan-4": "TIUPERBANDINGAN4DE65",
    "tiu-perbandingan-5": "TIUPERBANDINGAN5FG14",
  };
  for (const [id, code] of Object.entries(codes)) {
    assert.equal(getPackageAccessCode(id), code);
    assert.equal(validatePackageAccessCode(id, code), true);
    assert.equal(validatePackageAccessCode(id, code.toLowerCase()), true);
    assert.equal(validatePackageAccessCode(id, `  ${code.toLowerCase()}  `), true);
    assert.equal(validatePackageAccessCode(id, "SALAHKODE88"), false);
  }
});

test("kode akses Drill Aritmatika Sosial sesuai spesifikasi", () => {
  const codes: Record<string, string> = {
    "tiu-aritmatika-sosial-1": "TIUARITMATIKA1MN72",
    "tiu-aritmatika-sosial-2": "TIUARITMATIKA2PQ38",
    "tiu-aritmatika-sosial-3": "TIUARITMATIKA3RS64",
    "tiu-aritmatika-sosial-4": "TIUARITMATIKA4TU91",
    "tiu-aritmatika-sosial-5": "TIUARITMATIKA5VW45",
  };
  for (const [id, code] of Object.entries(codes)) {
    assert.equal(getPackageAccessCode(id), code);
    assert.equal(validatePackageAccessCode(id, code), true);
    assert.equal(validatePackageAccessCode(id, code.toLowerCase()), true);
    assert.equal(validatePackageAccessCode(id, `  ${code.toLowerCase()}  `), true);
    assert.equal(validatePackageAccessCode(id, "SALAHKODE88"), false);
  }
});

test("kode akses Drill Pilar Negara sesuai spesifikasi", () => {
  const codes: Record<string, string> = {
    "twk-pilar-negara-1": "TWKPILARNEGARA1PN55",
    "twk-pilar-negara-2": "TWKPILARNEGARA2AB81",
    "twk-pilar-negara-3": "TWKPILARNEGARA3CD64",
    "twk-pilar-negara-4": "TWKPILARNEGARA4EF92",
  };
  for (const [id, code] of Object.entries(codes)) {
    assert.equal(getPackageAccessCode(id), code);
    assert.equal(validatePackageAccessCode(id, code), true);
    assert.equal(validatePackageAccessCode(id, code.toLowerCase()), true);
    assert.equal(validatePackageAccessCode(id, `  ${code.toLowerCase()}  `), true);
    assert.equal(validatePackageAccessCode(id, "SALAHKODE88"), false);
  }
});

test("kode akses Drill Bahasa Indonesia sesuai spesifikasi", () => {
  const codes: Record<string, string> = {
    "twk-bahasa-indonesia-1": "TWKBAHASAINDONESIA1KL88",
    "twk-bahasa-indonesia-2": "TWKBAHASAINDONESIA2MN45",
    "twk-bahasa-indonesia-3": "TWKBAHASAINDONESIA3PQ92",
    "twk-bahasa-indonesia-4": "TWKBAHASAINDONESIA4RS37",
  };
  for (const [id, code] of Object.entries(codes)) {
    assert.equal(getPackageAccessCode(id), code);
    assert.equal(validatePackageAccessCode(id, code), true);
    assert.equal(validatePackageAccessCode(id, code.toLowerCase()), true);
    assert.equal(validatePackageAccessCode(id, `  ${code.toLowerCase()}  `), true);
    assert.equal(validatePackageAccessCode(id, "SALAHKODE88"), false);
  }
});

test("kode akses Drill Campuran sesuai spesifikasi", () => {
  const id = "tiu-campuran-1";
  const code = "TIUCAMPURAN1NX25";
  assert.equal(getPackageAccessCode(id), code);
  assert.equal(validatePackageAccessCode(id, code), true);
  assert.equal(validatePackageAccessCode(id, code.toLowerCase()), true);
  assert.equal(validatePackageAccessCode(id, `  ${code.toLowerCase()}  `), true);
  assert.equal(validatePackageAccessCode(id, "SALAHKODE88"), false);
});

test("kode akses Mini TO TIU SKD CASN, Mini TO TWK, dan Mini TO TKP sesuai spesifikasi", () => {
  const tiuCode = getPackageAccessCode("mini-tiu-skd-casn");
  assert.equal(tiuCode, "MINITIUSKD4K82");
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn", "MINITIUSKD4K82"), true);
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn", "minitiuskd4k82"), true);

  const tiu2Code = getPackageAccessCode("mini-tiu-skd-casn-2");
  assert.equal(tiu2Code, "MINITIUSKD2M73");
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-2", "MINITIUSKD2M73"), true);
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-2", "minitiuskd2m73"), true);
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-2", "  minitiuskd2m73  "), true);
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-2", "WRONGCODE88"), false);

  const tiu3Code = getPackageAccessCode("mini-tiu-skd-casn-3");
  assert.equal(tiu3Code, "MINITIUSKD3V85");
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-3", "MINITIUSKD3V85"), true);
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-3", "minitiuskd3v85"), true);
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-3", "  minitiuskd3v85  "), true);
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-3", "WRONGCODE99"), false);

  const tiu4Code = getPackageAccessCode("mini-tiu-skd-casn-4");
  assert.equal(tiu4Code, "MINITIUSKD4P29");
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-4", "MINITIUSKD4P29"), true);
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-4", "minitiuskd4p29"), true);
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-4", "  minitiuskd4p29  "), true);
  assert.equal(validatePackageAccessCode("mini-tiu-skd-casn-4", "WRONGCODE77"), false);

  const newTiuCode = getPackageAccessCode("mini-tiu-new-casn");
  assert.equal(newTiuCode, "MTTIUNIPSQUAD");
  assert.equal(validatePackageAccessCode("mini-tiu-new-casn", "MTTIUNIPSQUAD"), true);
  assert.equal(validatePackageAccessCode("mini-tiu-new-casn", "mttiunipsquad"), true);
  assert.equal(validatePackageAccessCode("mini-tiu-new-casn", "  mttiunipsquad  "), true);
  assert.equal(validatePackageAccessCode("mini-tiu-new-casn", "WRONGCODE55"), false);

  assert.equal(getPackageAccessCode("mini-tiu-new-casn-2"), undefined);
  assert.equal(getPackageAccessCode("mini-tiu-new-casn-3"), undefined);

  const twkCode = getPackageAccessCode("mini-twk-kebangsaan");
  assert.equal(twkCode, "MTTWKNIPSQUAD");
  assert.equal(validatePackageAccessCode("mini-twk-kebangsaan", "MTTWKNIPSQUAD"), true);
  assert.equal(validatePackageAccessCode("mini-twk-kebangsaan", "mttwknipsquad"), true);
  assert.equal(validatePackageAccessCode("mini-twk-kebangsaan", "  mttwknipsquad  "), true);
  assert.equal(validatePackageAccessCode("mini-twk-kebangsaan", "WRONGCODE12"), false);

  const tkpCode = getPackageAccessCode("mini-tkp-karakteristik");
  assert.equal(tkpCode, "MTTKPNIPSQUAD");
  assert.equal(validatePackageAccessCode("mini-tkp-karakteristik", "MTTKPNIPSQUAD"), true);
  assert.equal(validatePackageAccessCode("mini-tkp-karakteristik", "mttkpnipsquad"), true);
  assert.equal(validatePackageAccessCode("mini-tkp-karakteristik", "  mttkpnipsquad  "), true);
  assert.equal(validatePackageAccessCode("mini-tkp-karakteristik", "WRONGCODE99"), false);

  const twkTkpCode = getPackageAccessCode("mini-twk-tkp");
  assert.equal(twkTkpCode, "MTTWKTKPNIPSQUAD");
  assert.equal(validatePackageAccessCode("mini-twk-tkp", "MTTWKTKPNIPSQUAD"), true);
  assert.equal(validatePackageAccessCode("mini-twk-tkp", "mttwktkpnipsquad"), true);
  assert.equal(validatePackageAccessCode("mini-twk-tkp", "  mttwktkpnipsquad  "), true);
  assert.equal(validatePackageAccessCode("mini-twk-tkp", "WRONGCODE99"), false);
});

test("tidak ada kode akses duplikat di antara seluruh paket", () => {
  const codes = Object.values(PACKAGE_ACCESS_CODES);
  const uniqueCodes = new Set(codes);
  assert.equal(codes.length, uniqueCodes.size, "Ditemukan kode akses duplikat!");
});

test("kode master berlaku untuk seluruh paket", () => {
  for (const master of MASTER_ACCESS_CODES) {
    assert.equal(isMasterAccessCode(master), true);
    assert.equal(isMasterAccessCode(master.toLowerCase()), true);
    assert.equal(validatePackageAccessCode("tryout-new-casn-1", master), true);
    assert.equal(validatePackageAccessCode("tryout-new-casn-1", master.toLowerCase()), true);
    assert.equal(validatePackageAccessCode("mini-twk-kebangsaan", master), true);
    assert.equal(validatePackageAccessCode("mini-twk-kebangsaan", `  ${master}  `), true);
    assert.equal(validatePackageAccessCode("twk-pancasila-1", master), true);
  }
});

test("normalisasi kode akses menangani huruf kecil dan spasi", () => {
  assert.equal(normalizeAccessCode("  mttwknipsquad  "), "MTTWKNIPSQUAD");
  assert.equal(validatePackageAccessCode("mini-twk-kebangsaan", " mttwknipsquad "), true);
  assert.equal(validatePackageAccessCode("mini-twk-kebangsaan", "SALAHKODE"), false);
});

test("kode bundle MOGAJADIPNS membuka Try Out SKD Paket 1 dan seluruh Drill TIU", () => {
  assert.equal(isMasterAccessCode("MOGAJADIPNS"), false);

  const tiuDrillIds = DRILL_PACKAGES
    .filter((pkg) => pkg.category === "TIU")
    .map((pkg) => pkg.id);
  const expectedBundleIds = ["tryout-new-casn-1", ...tiuDrillIds];

  assert.equal(tiuDrillIds.length, 43);
  assert.equal(expectedBundleIds.length, 44);
  assert.deepEqual(BUNDLE_ACCESS_CODES.MOGAJADIPNS, expectedBundleIds);
  assert.deepEqual(getBundlePackageIds("  moga jadi pns  "), expectedBundleIds);

  for (const id of expectedBundleIds) {
    assert.equal(validatePackageAccessCode(id, "MOGAJADIPNS"), true);
    assert.equal(validatePackageAccessCode(id, "mogajadipns"), true);
    assert.equal(validatePackageAccessCode(id, "  moga jadi pns  "), true);
  }

  for (const excludedId of [
    "tryout-new-casn-2",
    "mini-tiu-new-casn",
    "twk-pancasila-1",
    "tkp-pelayanan-publik-1",
    "ujian-ipa-ekosistem-tata-surya",
  ]) {
    assert.equal(validatePackageAccessCode(excludedId, "MOGAJADIPNS"), false);
    assert.deepEqual(getUnlockedPackageIdsForAccessCode(excludedId, "MOGAJADIPNS"), []);
  }

  assert.deepEqual(
    getUnlockedPackageIdsForAccessCode("tryout-new-casn-1", "MOGAJADIPNS"),
    expectedBundleIds,
  );
  assert.deepEqual(
    getUnlockedPackageIdsForAccessCode("tiu-pola-angka-1", "mogajadipns"),
    expectedBundleIds,
  );
  assert.deepEqual(
    getUnlockedPackageIdsForAccessCode("tryout-new-casn-1", "TOCASN1NIPSQUAD"),
    ["tryout-new-casn-1"],
  );
  assert.equal(validatePackageAccessCode("tryout-new-casn-1", "TOCASN1NIPSQUAD"), true);
  assert.equal(validatePackageAccessCode("tiu-pola-angka-1", "TIUPOLAANGKA1AB48"), true);
});

test("kode akses Extra membuka seluruh paket Extra beserta kode master", () => {
  assert.ok(EXTRA_ACCESS_CODES.length > 0);
  for (const code of EXTRA_ACCESS_CODES) {
    assert.equal(validateExtraAccessCode(code), true);
    assert.equal(validateExtraAccessCode(code.toLowerCase()), true);
    assert.equal(validateExtraAccessCode(`  ${code}  `), true);
  }
  for (const master of MASTER_ACCESS_CODES) {
    assert.equal(validateExtraAccessCode(master), true);
    assert.equal(validateExtraAccessCode(`  ${master.toLowerCase()}  `), true);
  }
  assert.equal(validateExtraAccessCode(""), false);
  assert.equal(validateExtraAccessCode("   "), false);
  assert.equal(validateExtraAccessCode("KODESALAH"), false);
  assert.equal(validateExtraAccessCode("TOCASN1NIPSQUAD"), false);
});
