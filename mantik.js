// İrsaliye arşivi: saf mantık (tarayıcı ve Node testleri ortak). 2026-12-14
const HARF = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" };

export function normal(s) {
  return String(s ?? "").replace(/İ/g, "i").replace(/I/g, "ı").toLocaleLowerCase("tr")
    .replace(/[çğıöşüâîû]/g, h => HARF[h]).replace(/\s+/g, " ").trim();
}

export function eslesir(kayit, arama) {
  const kelimeler = normal(arama).split(" ").filter(Boolean);
  if (!kelimeler.length) return true;
  const metin = [kayit.firma, kayit.no, kayit.aciklama].map(normal).join(" | ");
  return kelimeler.every(k => metin.includes(k));
}

const iki = n => String(n).padStart(2, "0");
const isoYap = d => `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;

export function trTarih(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  return m ? `${m[3]}.${m[2]}.${m[1]}` : "";
}

export function isoTarih(tr) {
  const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(tr || "").trim());
  if (!m) return null;
  const d = new Date(+m[3], +m[2] - 1, +m[1]);
  if (d.getDate() !== +m[1] || d.getMonth() !== +m[2] - 1) return null;
  return isoYap(d);
}

export function varsayilanAralik(bugun = new Date()) {
  const bas = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate() - 30);
  return { bas: isoYap(bas), son: isoYap(bugun) };
}

export function sikistirHedef(w, h, enUzun = 1600) {
  const o = Math.min(1, enUzun / Math.max(w, h));
  return { w: Math.round(w * o), h: Math.round(h * o) };
}

export function gunGrupla(kayitlar) {
  const zaman = k => (k.eklenme && typeof k.eklenme.toMillis === "function") ? k.eklenme.toMillis() : (+k.eklenme || 0);
  const s = [...kayitlar].sort((a, b) => (a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : zaman(b) - zaman(a)));
  const out = [];
  for (const k of s) {
    if (!out.length || out[out.length - 1].tarih !== k.tarih) out.push({ tarih: k.tarih, kayitlar: [] });
    out[out.length - 1].kayitlar.push(k);
  }
  return out;
}

export const KULLANICI_UZANTI = "@irsaliye.onsoz";
// Kullanıcı adı → Firebase e-postası; "@" içeriyorsa e-posta olarak bırakılır.
export function girisEposta(s) {
  const ham = String(s ?? "").trim();
  if (!ham) return "";
  if (ham.includes("@")) return ham.toLocaleLowerCase("en");
  return normal(ham).replace(/\s+/g, "") + KULLANICI_UZANTI; // "Önsöz" → onsoz
}
export function gorunenAd(e) {
  const k = String(e ?? "");
  return k.endsWith(KULLANICI_UZANTI) ? k.slice(0, -KULLANICI_UZANTI.length) : k;
}

// Toplu yükleme: satırda eksik ne var ("" = tamam).
export function satirEksik(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s.tarih || ""));
  const gecerli = m && isoTarih(`${m[3]}.${m[2]}.${m[1]}`) === s.tarih;
  if (!gecerli) return "Tarih gerekli";
  if (!String(s.firma || "").trim()) return "Firma gerekli";
  return "";
}
export function topluOzet(satirlar) {
  const o = { tamam: 0, hata: 0, bekliyor: 0 };
  for (const s of satirlar) o[s.durum in o ? s.durum : "bekliyor"]++;
  return o;
}
