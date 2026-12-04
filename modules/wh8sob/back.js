/* hizmet-manset-dizin — dev başlık satırları. Yer tutucular: hmkimlik hmbaslik hmmetin hmsatir. */
const pick = (v) => {
  if (v == null) return "";
  if (typeof v !== "object") return String(v);
  if (typeof wmPickLang === "function") { try { return wmPickLang(v, json.lang) || ""; } catch (e) { /* alt satır */ } }
  return String(v[json.lang] ?? Object.values(v)[0] ?? "");
};
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const href = (v) => {
  const s = String(v ?? "").trim().replace(/\{\{lang\}\}/g, json.lang || "tr");
  if (!s || /^\s*(javascript|vbscript|data|file):/i.test(s)) return "";
  if (/^(https?:)?\/\//i.test(s) || /^(mailto:|tel:|#)/i.test(s)) return s;
  return wxLangInternalHref(s);
};
const disEk = (u) => (/^(https?:)?\/\//i.test(u) ? ' target="_blank" rel="noopener noreferrer"' : "");
const { desing: des = {} } = json;
const kimlik = String(des.kimlik || "").replace(/[^a-z0-9_-]/gi, "");
const baslik = pick(des.baslik).trim();
const metin = pick(des.metin).trim();
const veri = (Array.isArray(json.data) ? json.data : []).map((o) => ({ b: pick(o?.baslik).trim(), m: pick(o?.metin).trim(), u: href(o?.url) })).filter((o) => o.b);
const satir = veri.map((o) => `<li class="modulex-hm-satir"><h3 class="modulex-hm-ad">${o.u ? `<a class="modulex-hm-bag" href="${esc(o.u)}"${disEk(o.u)}><span>${esc(o.b)}</span></a>` : `<span>${esc(o.b)}</span>`}</h3>${o.m ? `<p class="modulex-hm-not">${esc(o.m)}</p>` : ""}</li>`).join("");
html = html
  .replaceAll("{{hmkimlik}}", () => (kimlik ? ` id="${kimlik}"` : ""))
  .replaceAll("{{hmbaslik}}", () => esc(baslik))
  .replaceAll("{{hmmetin}}", () => (metin ? `<p class="modulex-hm-metin">${esc(metin)}</p>` : ""))
  .replaceAll("{{hmsatir}}", () => satir);
if (!baslik || !satir) html = "";
