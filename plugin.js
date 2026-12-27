/* 123AV for Kino v1.3.4 */
const BASE = "https://123av.com";
const CDN = "https://icdn.123av.me";
const LANG = "en";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

function headers(extra) {
  const h = {
    "User-Agent": UA,
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    Referer: BASE + "/",
  };
  if (extra) for (const k in extra) h[k] = extra[k];
  return h;
}

function decodeEntities(s) {
  return String(s || "")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, function (_, n) {
      return String.fromCharCode(parseInt(n, 10));
    })
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(s) {
  return String(s || "").replace(/<[^>]+>/g, "");
}

/* Minimal MD5 (hex) — matches site coverUrl/previewUrl path folder */
function md5hex(str) {
  function toUtf8(s) {
    const out = [];
    for (let i = 0; i < s.length; i++) {
      let c = s.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) {
        out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else if (c < 0xd800 || c >= 0xe000) {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      } else {
        i++;
        c = 0x10000 + (((c & 0x3ff) << 10) | (s.charCodeAt(i) & 0x3ff));
        out.push(
          0xf0 | (c >> 18),
          0x80 | ((c >> 12) & 0x3f),
          0x80 | ((c >> 6) & 0x3f),
          0x80 | (c & 0x3f)
        );
      }
    }
    return out;
  }
  function add32(a, b) {
    return (a + b) & 0xffffffff;
  }
  function cmn(q, a, b, x, s, t) {
    a = add32(add32(a, q), add32(x, t));
    return add32((a << s) | (a >>> (32 - s)), b);
  }
  function ff(a, b, c, d, x, s, t) {
    return cmn((b & c) | (~b & d), a, b, x, s, t);
  }
  function gg(a, b, c, d, x, s, t) {
    return cmn((b & d) | (c & ~d), a, b, x, s, t);
  }
  function hh(a, b, c, d, x, s, t) {
    return cmn(b ^ c ^ d, a, b, x, s, t);
  }
  function ii(a, b, c, d, x, s, t) {
    return cmn(c ^ (b | ~d), a, b, x, s, t);
  }
  function md5cycle(x, k) {
    let a = x[0],
      b = x[1],
      c = x[2],
      d = x[3];
    a = ff(a, b, c, d, k[0], 7, -680876936);
    d = ff(d, a, b, c, k[1], 12, -389564586);
    c = ff(c, d, a, b, k[2], 17, 606105819);
    b = ff(b, c, d, a, k[3], 22, -1044525330);
    a = ff(a, b, c, d, k[4], 7, -176418897);
    d = ff(d, a, b, c, k[5], 12, 1200080426);
    c = ff(c, d, a, b, k[6], 17, -1473231341);
    b = ff(b, c, d, a, k[7], 22, -45705983);
    a = ff(a, b, c, d, k[8], 7, 1770035416);
    d = ff(d, a, b, c, k[9], 12, -1958414417);
    c = ff(c, d, a, b, k[10], 17, -42063);
    b = ff(b, c, d, a, k[11], 22, -1990404162);
    a = ff(a, b, c, d, k[12], 7, 1804603682);
    d = ff(d, a, b, c, k[13], 12, -40341101);
    c = ff(c, d, a, b, k[14], 17, -1502002290);
    b = ff(b, c, d, a, k[15], 22, 1236535329);
    a = gg(a, b, c, d, k[1], 5, -165796510);
    d = gg(d, a, b, c, k[6], 9, -1069501632);
    c = gg(c, d, a, b, k[11], 14, 643717713);
    b = gg(b, c, d, a, k[0], 20, -373897302);
    a = gg(a, b, c, d, k[5], 5, -701558691);
    d = gg(d, a, b, c, k[10], 9, 38016083);
    c = gg(c, d, a, b, k[15], 14, -660478335);
    b = gg(b, c, d, a, k[4], 20, -405537848);
    a = gg(a, b, c, d, k[9], 5, 568446438);
    d = gg(d, a, b, c, k[14], 9, -1019803690);
    c = gg(c, d, a, b, k[3], 14, -187363961);
    b = gg(b, c, d, a, k[8], 20, 1163531501);
    a = gg(a, b, c, d, k[13], 5, -1444681467);
    d = gg(d, a, b, c, k[2], 9, -51403784);
    c = gg(c, d, a, b, k[7], 14, 1735328473);
    b = gg(b, c, d, a, k[12], 20, -1926607734);
    a = hh(a, b, c, d, k[5], 4, -378558);
    d = hh(d, a, b, c, k[8], 11, -2022574463);
    c = hh(c, d, a, b, k[11], 16, 1839030562);
    b = hh(b, c, d, a, k[14], 23, -35309556);
    a = hh(a, b, c, d, k[1], 4, -1530992060);
    d = hh(d, a, b, c, k[4], 11, 1272893353);
    c = hh(c, d, a, b, k[7], 16, -155497632);
    b = hh(b, c, d, a, k[10], 23, -1094730640);
    a = hh(a, b, c, d, k[13], 4, 681279174);
    d = hh(d, a, b, c, k[0], 11, -358537222);
    c = hh(c, d, a, b, k[3], 16, -722521979);
    b = hh(b, c, d, a, k[6], 23, 76029189);
    a = hh(a, b, c, d, k[9], 4, -640364487);
    d = hh(d, a, b, c, k[12], 11, -421815835);
    c = hh(c, d, a, b, k[15], 16, 530742520);
    b = hh(b, c, d, a, k[2], 23, -995338651);
    a = ii(a, b, c, d, k[0], 6, -198630844);
    d = ii(d, a, b, c, k[7], 10, 1126891415);
    c = ii(c, d, a, b, k[14], 15, -1416354905);
    b = ii(b, c, d, a, k[5], 21, -57434055);
    a = ii(a, b, c, d, k[12], 6, 1700485571);
    d = ii(d, a, b, c, k[3], 10, -1894986606);
    c = ii(c, d, a, b, k[10], 15, -1051523);
    b = ii(b, c, d, a, k[1], 21, -2054922799);
    a = ii(a, b, c, d, k[8], 6, 1873313359);
    d = ii(d, a, b, c, k[15], 10, -30611744);
    c = ii(c, d, a, b, k[6], 15, -1560198380);
    b = ii(b, c, d, a, k[13], 21, 1309151649);
    a = ii(a, b, c, d, k[4], 6, -145523070);
    d = ii(d, a, b, c, k[11], 10, -1120210379);
    c = ii(c, d, a, b, k[2], 15, 718787259);
    b = ii(b, c, d, a, k[9], 21, -343485551);
    x[0] = add32(a, x[0]);
    x[1] = add32(b, x[1]);
    x[2] = add32(c, x[2]);
    x[3] = add32(d, x[3]);
  }
  const bytes = toUtf8(String(str));
  const n = bytes.length;
  const n16 = (((n + 8) >> 6) + 1) * 16;
  const arr = new Array(n16);
  for (let i = 0; i < n16; i++) arr[i] = 0;
  for (let i = 0; i < n; i++) arr[i >> 2] |= bytes[i] << ((i % 4) * 8);
  arr[n >> 2] |= 0x80 << ((n % 4) * 8);
  arr[n16 - 2] = n * 8;
  let state = [1732584193, -271733879, -1732584194, 271733878];
  for (let i = 0; i < n16; i += 16) {
    const block = arr.slice(i, i + 16);
    md5cycle(state, block);
  }
  let hex = "";
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const b = (state[i] >> (j * 8)) & 0xff;
      hex += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return hex;
}

/** Real DVD-style still. Missing on some very new titles (CDN 404 → empty poster). */
function posterForSlug(slug) {
  if (!slug) return undefined;
  const lower = String(slug).toLowerCase();
  const folder = md5hex(lower).slice(0, 2);
  return CDN + "/img2/s500/" + folder + "/" + lower + "/cover.jpg";
}

async function fetchText(path) {
  const url = path.indexOf("http") === 0 ? path : BASE + path;
  const r = await kino.fetch(url, { headers: headers() });
  if (r.status === 429) throw kino.error("rate_limited", "demasiadas peticiones");
  if (r.status === 404) throw kino.error("not_found");
  if (!r.ok) throw kino.error("unavailable", "el sitio respondió " + r.status);
  return r.text();
}

/**
 * Parse listing cards with real titles.
 * Stills: only cover.jpg (img2/s500|s360/.../cover.jpg). The site's data-preview
 * points at an MP4 hover clip named preview.png — never use it as poster.
 */
function parseListing(html) {
  const items = [];
  const seen = {};

  function normalizePoster(url) {
    if (!url) return undefined;
    let u = String(url).trim();
    if (!u || u === '""') return undefined;
    // Reject hover video clips (mislabeled .png/.jpg/.webp under /preview/)
    if (/\/preview\//i.test(u)) return undefined;
    if (!/\.(jpg|jpeg|webp)(\?|$)/i.test(u) && !/\/cover\./i.test(u)) {
      return undefined;
    }
    u = u.replace(/\/img2\/s360\//i, "/img2/s500/");
    return u;
  }

  function push(slug, title, poster, runtimeMinutes) {
    if (!slug || seen[slug]) return;
    seen[slug] = true;
    let t = decodeEntities(stripTags(title || ""));
    if (!t || t.length < 2) t = slug.replace(/-/g, " ").toUpperCase();
    if (t.length > 200) t = t.slice(0, 197) + "…";
    let art = normalizePoster(poster);
    if (!art) art = posterForSlug(slug);
    items.push({
      id: slug,
      ref: slug,
      title: t,
      kind: "movie",
      poster: art,
      backdrop: art,
      runtimeMinutes: runtimeMinutes,
      adult: true,
    });
  }

  // 1) card__link with inner text (main grid)
  const linkRe =
    /<a class="card__link[^"]*"\s+href="\/(?:[a-z]{2}\/)?v\/([a-zA-Z0-9_-]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = linkRe.exec(html)) !== null) {
    const slug = m[1];
    const title = m[2];
    const around = html.slice(Math.max(0, m.index - 900), m.index + 200);
    let poster;
    const imgM =
      around.match(
        /src="(https:\/\/icdn\.123av\.me\/img2\/[^"]+\/cover\.(?:jpg|jpeg|webp)[^"]*)"/i
      ) ||
      around.match(
        /src="(https:\/\/icdn\.123av\.me\/[^"]+\/cover\.(?:jpg|jpeg|webp)[^"]*)"/i
      );
    if (imgM) poster = imgM[1];
    let runtimeMinutes;
    const durM = around.match(
      /class="[^"]*(?:dur|duration)[^"]*"[^>]*>(\d+:\d+(?::\d+)?)/i
    );
    if (durM) {
      const parts = durM[1].split(":").map(function (x) {
        return parseInt(x, 10);
      });
      let secs = 0;
      if (parts.length === 3) secs = parts[0] * 3600 + parts[1] * 60 + parts[2];
      else if (parts.length === 2) secs = parts[0] * 60 + parts[1];
      if (secs > 0) runtimeMinutes = Math.max(1, Math.round(secs / 60));
    }
    push(slug, title, poster, runtimeMinutes);
  }

  // 2) featured slides: h2.featured__title
  const featRe =
    /href="\/(?:[a-z]{2}\/)?v\/([a-zA-Z0-9_-]+)"[^>]*>\s*<h2 class="featured__title">([^<]+)<\/h2>/gi;
  while ((m = featRe.exec(html)) !== null) {
    const around = html.slice(Math.max(0, m.index - 700), m.index + 100);
    let poster;
    const imgM = around.match(
      /src="(https:\/\/icdn\.123av\.me\/[^"]+\/cover\.(?:jpg|jpeg|webp)[^"]*)"/i
    );
    if (imgM) poster = imgM[1];
    push(m[1], m[2], poster, undefined);
  }

  // 3) any /v/slug if nothing matched (SPA shell)
  if (items.length === 0) {
    const anyRe = /href="\/(?:[a-z]{2}\/)?v\/([a-zA-Z0-9_-]+)"/g;
    while ((m = anyRe.exec(html)) !== null) {
      const slug = m[1];
      if (seen[slug]) continue;
      const chunk = html.slice(m.index, m.index + 400);
      const tM =
        chunk.match(/featured__title">([^<]+)/) ||
        chunk.match(/>([A-Z0-9][A-Z0-9._-]{2,}[^<]{0,120})</);
      push(slug, tM ? tM[1] : slug, null, undefined);
    }
  }

  return items;
}

function withPage(path, page) {
  if (!page) return path;
  if (path.indexOf("page=") !== -1)
    return path.replace(/page=\d+/, "page=" + page);
  return path + (path.indexOf("?") >= 0 ? "&" : "?") + "page=" + page;
}

/**
 * Extract player embed hash from video page HTML.
 * Site embeds sources as:
 *   JSON.parse('[{"number":1,"name":"1","url":"https:\/\/sadie-shop.site\/e\/HASH"}]')
 */
function extractEmbedHash(html) {
  if (!html) return null;

  let m = html.match(/JSON\.parse\('(\[[\s\S]*?\])'\)/);
  if (m) {
    try {
      const raw = m[1]
        .replace(/\\u0022/g, '"')
        .replace(/\\\//g, "/")
        .replace(/\\"/g, '"');
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        for (let i = 0; i < arr.length; i++) {
          const it = arr[i];
          if (it && it.url) {
            const url = String(it.url).split("\\").join("");
            const um = url.match(/\/e\/([A-Za-z0-9_]+)/);
            if (um) return um[1];
          }
        }
      }
    } catch (e) {}
  }

  m = html.match(
    /sadie-shop\.site(?:\\\/|\/)e(?:\\\/|\/)([A-Za-z0-9_]{4,24})/i
  );
  if (m) return m[1];

  const mild = String(html)
    .replace(/\\u0022/g, '"')
    .replace(/\\\//g, "/")
    .replace(/\\"/g, '"');
  m = mild.match(/sadie-shop\.site\/e\/([A-Za-z0-9_]{4,24})/i);
  if (m) return m[1];
  m = mild.match(/["']https?:\/\/[^"']+\/e\/([A-Za-z0-9_]{4,24})["']/i);
  if (m) return m[1];

  m = html.match(/\/e\/([A-Za-z0-9_]{4,24})/);
  if (m) return m[1];

  return null;
}

async function streamFromHash(hashId) {
  const url =
    "https://sadie-shop.site/stream?id=" + encodeURIComponent(hashId);
  const r = await kino.fetch(url, {
    headers: headers({
      Accept: "application/json, text/plain, */*",
      Referer: "https://sadie-shop.site/e/" + hashId,
      Origin: "https://sadie-shop.site",
    }),
  });
  if (!r.ok) throw kino.error("unavailable", "stream API " + r.status);
  let data;
  try {
    data = r.json();
  } catch (e) {
    throw kino.error("unavailable", "stream API no devolvió JSON");
  }
  if (!data || data.status !== "ok" || !data.media || !data.media.stream) {
    throw kino.error("unavailable", "sin media.stream");
  }
  return data.media;
}

async function rowFrom(path, id, title, limit) {
  try {
    const html = await fetchText(path);
    const items = parseListing(html);
    if (!items.length) return null;
    return {
      id: id,
      title: title,
      items: items.slice(0, limit || 60),
      ref: path,
      genre: "otros",
    };
  } catch (e) {
    return null;
  }
}

export async function search(query) {
  await null;
  const q = (query.q || "").trim();
  if (!q) return [];

  let path;
  let page = 1;
  if (query.cursor) {
    const c = String(query.cursor);
    if (c.indexOf("|") >= 0) {
      const parts = c.split("|");
      path = parts[0];
      page = parseInt(parts[1], 10) || 1;
    } else {
      path = c;
      const pm = c.match(/page=(\d+)/);
      if (pm) page = parseInt(pm[1], 10);
    }
  } else {
    path =
      "/" +
      LANG +
      "/search?keyword=" +
      encodeURIComponent(q.slice(0, 80));
  }

  const html = await fetchText(withPage(path, page > 1 ? page : 0));
  const items = parseListing(html);
  const nextPage = page + 1;
  const hasMore =
    items.length >= 10 || html.indexOf("page=" + nextPage) !== -1;

  if (hasMore && items.length) {
    return {
      items: items.slice(0, 100),
      next: path + "|" + nextPage,
    };
  }
  return items.slice(0, 100);
}

export async function home() {
  await null;
  const rows = [];
  // Prefer pages that still SSR some cards (/new, /hot, …). Home "/" is mostly SPA.
  const specs = [
    ["/" + LANG + "/new", "new", "Recién agregados"],
    ["/" + LANG + "/hot", "hot", "Hot"],
    ["/" + LANG + "/recent", "recent", "Recientes"],
    ["/" + LANG, "home", "Destacados"],
    ["/" + LANG + "/all?sort=today", "today", "Hoy"],
    ["/" + LANG + "/all?sort=week", "week", "Esta semana"],
    ["/" + LANG + "/all?sort=month", "month", "Este mes"],
    ["/" + LANG + "/uncensored", "uncensored", "Uncensored"],
    ["/" + LANG + "/uncensored-leaked", "leaked", "Uncensored Leaked"],
    ["/" + LANG + "/censored", "censored", "Censored"],
  ];
  for (let i = 0; i < specs.length; i++) {
    const row = await rowFrom(specs[i][0], specs[i][1], specs[i][2], 60);
    if (row) rows.push(row);
  }
  return rows;
}

export async function browse(ref, cursor) {
  await null;
  let path = ref;
  let page = 1;
  if (cursor) {
    const c = String(cursor);
    if (c.indexOf("|") >= 0) {
      const parts = c.split("|");
      path = parts[0];
      page = parseInt(parts[1], 10) || 1;
    } else if (/^\d+$/.test(c)) {
      page = parseInt(c, 10);
    } else {
      path = c;
    }
  }
  const html = await fetchText(withPage(path, page > 1 ? page : 0));
  const items = parseListing(html);
  const nextPage = page + 1;
  const hasMore = items.length >= 10;
  return {
    items: items.slice(0, 60),
    next: hasMore ? path + "|" + nextPage : undefined,
  };
}

async function resolveSupJavVas(id) {
  id = String(id || "").trim().replace(/\.html$/i, "");
  if (!/^\d+$/.test(id)) throw kino.error("not_found", "Referencia SupJAV no valida");

  const pageUrl = "https://supjav.com/" + id + ".html";
  const pageResult = await kino.browser.page(pageUrl, {
    timeoutMs: 20000
  });
  const html =
    typeof pageResult === "string" ? pageResult :
    pageResult && typeof pageResult.html === "string" ? pageResult.html :
    pageResult && typeof pageResult.content === "string" ? pageResult.content :
    pageResult && typeof pageResult.text === "string" ? pageResult.text :
    pageResult && typeof pageResult.body === "string" ? pageResult.body :
    "";
  if (!html) {
    const pageKeys = pageResult && typeof pageResult === "object" ? Object.keys(pageResult).join(",") : typeof pageResult;
    throw kino.error("unavailable", "Kino no devolvio HTML de SupJAV (" + pageKeys + ")");
  }
  let dataLink = "";
  const anchorRe = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = anchorRe.exec(html)) !== null) {
    const attrs = match[1] || "";
    if (!/\bclass\s*=\s*(["'])[^"']*\bbtn-server\b[^"']*\1/i.test(attrs)) continue;
    const label = stripTags(match[2] || "").replace(/\s+/g, " ").trim().toUpperCase();
    if (label !== "VAS") continue;
    const attr = attrs.match(/\bdata-link\s*=\s*(["'])([\s\S]*?)\1/i);
    if (attr) {
      dataLink = decodeEntities(attr[2]).trim();
      break;
    }
  }
  if (!dataLink) {
    throw kino.error("unavailable", "SupJAV no ofrece el reproductor VAS para este titulo");
  }

  const gatewayUrl =
    "https://lk1.supremejav.com/supjav.php?l=" + encodeURIComponent(dataLink);
  const gatewayResponse = await kino.fetch(gatewayUrl, {
    method: "GET",
    headers: {
      "User-Agent": UA,
      "Accept": "text/html,*/*",
      "Referer": "https://supjav.com/"
    }
  });
  if (!gatewayResponse.ok) {
    throw kino.error(
      "unavailable",
      "El gateway SupJAV respondio HTTP " + gatewayResponse.status
    );
  }

  const gatewayHtml = await gatewayResponse.text();
  const olidMatch = String(gatewayHtml || "").match(
    /var\s+OLID\s*=\s*['"]([^'"]+)['"]/i
  );
  if (!olidMatch) {
    throw kino.error(
      "unavailable",
      "El gateway SupJAV no devolvio la variable OLID"
    );
  }

  const reversed = olidMatch[1].split("").reverse().join("");
  const protectorUrl =
    "https://lk1.supremejav.com/supjav.php?c=" + encodeURIComponent(reversed);
  const protectorResponse = await kino.fetch(protectorUrl, {
    method: "GET",
    redirect: "manual",
    headers: {
      "User-Agent": UA,
      "Accept": "*/*",
      "Referer": gatewayUrl
    }
  });
  const responseHeaders = protectorResponse.headers || {};
  const locationKey = Object.keys(responseHeaders).find(
    key => key.toLowerCase() === "location"
  );
  const location = locationKey ? responseHeaders[locationKey] : "";
  if (!location) {
    throw kino.error(
      "unavailable",
      "El protector SupJAV no devolvio redireccion VAS (HTTP " +
        protectorResponse.status + ")"
    );
  }

  const player = new URL(location, protectorUrl);
  const fileMatch = player.pathname.match(/\/e\/([A-Za-z0-9_-]+)/i);
  if (!fileMatch || player.hostname.toLowerCase() !== "vvaassjjav.xyz") {
    throw kino.error("unavailable", "La redireccion de SupJAV no contiene un reproductor VAS valido");
  }
  const filecode = fileMatch[1];
  const playerReferer = player.origin + player.pathname;

  const apiResponse = await kino.fetch("https://vvaassjjav.xyz/api/stream", {
    method: "POST",
    headers: {
      "User-Agent": UA,
      "Accept": "application/json, text/plain, */*",
      "Content-Type": "application/json",
      "Referer": playerReferer,
      "Origin": "https://vvaassjjav.xyz"
    },
    body: JSON.stringify({
      filecode: filecode,
      device: "web",
      codecs: ["av1", "h265"]
    })
  });
  if (!apiResponse.ok) {
    throw kino.error("unavailable", "La API VAS respondio HTTP " + apiResponse.status);
  }

  let streamData;
  try {
    streamData = await apiResponse.json();
  } catch (_) {
    throw kino.error("unavailable", "La API VAS devolvio una respuesta JSON no valida");
  }
  const streamUrl = String(streamData && streamData.streaming_url || "").trim();
  if (!/^https:\/\/[^\s"'<>]+\.m3u8(?:[?#][^\s"'<>]*)?$/i.test(streamUrl)) {
    throw kino.error("unavailable", "VAS no devolvio una URL HLS valida");
  }

  return {
    url: streamUrl,
    mime: "application/vnd.apple.mpegurl",
    headers: {
      "Referer": playerReferer,
      "User-Agent": UA
    },
    poster: streamData.thumbnail || undefined
  };
}

async function resolveSupJavServer(id, serverName) {
  id = String(id || "").trim().replace(/\.html$/i, "");
  if (!/^\d+$/.test(id)) throw kino.error("not_found", "Referencia SupJAV no valida");

  const pageUrl = "https://supjav.com/" + id + ".html";
  const pageResult = await kino.browser.page(pageUrl, { timeoutMs: 20000 });
  const html =
    typeof pageResult === "string" ? pageResult :
    pageResult && typeof pageResult.html === "string" ? pageResult.html :
    pageResult && typeof pageResult.content === "string" ? pageResult.content :
    pageResult && typeof pageResult.text === "string" ? pageResult.text :
    pageResult && typeof pageResult.body === "string" ? pageResult.body : "";

  if (!html) throw kino.error("unavailable", "No se pudo leer SupJAV para " + serverName);

  let dataLink = "";
  const anchorRe = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = anchorRe.exec(html)) !== null) {
    const attrs = match[1] || "";
    if (!/\bclass\s*=\s*(["'])[^"']*\bbtn-server\b[^"']*\1/i.test(attrs)) continue;
    const label = stripTags(match[2] || "").replace(/\s+/g, " ").trim().toUpperCase();
    if (label !== serverName) continue;
    const attr = attrs.match(/\bdata-link\s*=\s*(["'])([\s\S]*?)\1/i);
    if (attr) {
      dataLink = decodeEntities(attr[2]).trim();
      break;
    }
  }
  if (!dataLink) throw kino.error("unavailable", "SupJAV no ofrece " + serverName);

  const gatewayUrl = "https://lk1.supremejav.com/supjav.php?l=" + encodeURIComponent(dataLink);
  const gatewayResponse = await kino.fetch(gatewayUrl, {
    method: "GET",
    headers: {
      "User-Agent": UA,
      "Accept": "text/html,*/*",
      "Referer": "https://supjav.com/"
    }
  });
  if (!gatewayResponse.ok) {
    throw kino.error("unavailable", serverName + ": gateway HTTP " + gatewayResponse.status);
  }

  const gatewayHtml = await gatewayResponse.text();
  const olidMatch = String(gatewayHtml || "").match(/var\s+OLID\s*=\s*['"]([^'"]+)['"]/i);
  if (!olidMatch) throw kino.error("unavailable", serverName + ": no se encontro OLID");

  const protectorUrl = "https://lk1.supremejav.com/supjav.php?c=" +
    encodeURIComponent(olidMatch[1].split("").reverse().join(""));
  const protectorResponse = await kino.fetch(protectorUrl, {
    method: "GET",
    redirect: "manual",
    headers: {
      "User-Agent": UA,
      "Accept": "*/*",
      "Referer": gatewayUrl
    }
  });

  const responseHeaders = protectorResponse.headers || {};
  const locationKey = Object.keys(responseHeaders).find(
    key => key.toLowerCase() === "location"
  );
  const location = locationKey ? responseHeaders[locationKey] : "";
  if (!location) {
    throw kino.error("unavailable", serverName + ": no hubo redireccion (HTTP " +
      protectorResponse.status + ")");
  }

  const playerUrl = new URL(location, protectorUrl).href;
  const captured = await kino.browser.capture(playerUrl, {
    match: "m3u8",
    timeoutMs: 22000
  });

  const seen = new Set();
  function findHls(value, depth) {
    if (!value || depth > 9) return null;
    if (typeof value === "string") {
      return /^https:\/\/[^\s"'<>]+\.m3u8(?:[?#][^\s"'<>]*)?$/i.test(value)
        ? { url: value, headers: {} } : null;
    }
    if (typeof value !== "object" || seen.has(value)) return null;
    seen.add(value);

    if (Array.isArray(value)) {
      for (const item of value) {
        const found = findHls(item, depth + 1);
        if (found) return found;
      }
      return null;
    }

    const ownHeaders = value.headers && typeof value.headers === "object"
      ? value.headers : {};
    for (const key of ["url", "file", "src"]) {
      const candidate = value[key];
      if (typeof candidate === "string" &&
          /^https:\/\/[^\s"'<>]+\.m3u8(?:[?#][^\s"'<>]*)?$/i.test(candidate)) {
        return { url: candidate, headers: ownHeaders };
      }
    }
    for (const key of Object.keys(value)) {
      const found = findHls(value[key], depth + 1);
      if (found) {
        return {
          url: found.url,
          headers: Object.keys(found.headers || {}).length ? found.headers : ownHeaders
        };
      }
    }
    return null;
  }

  const media = findHls(captured, 0);
  if (!media) throw kino.error("unavailable", serverName + ": captura sin URL HLS");

  const headers = Object.assign({}, media.headers || {});
  if (!headers.Referer && !headers.referer) headers.Referer = playerUrl;
  if (!headers["User-Agent"] && !headers["user-agent"]) headers["User-Agent"] = UA;

  return {
    url: media.url,
    mime: "application/vnd.apple.mpegurl",
    headers: headers
  };
}

async function resolveSupJavAuto(id) {
  const errors = [];
  try {
    return await resolveSupJavVas(id);
  } catch (error) {
    errors.push("VAS: " + (error && error.message ? error.message : String(error)));
  }
  try {
    return await resolveSupJavServer(id, "LUC");
  } catch (error) {
    errors.push("Luminscdn: " + (error && error.message ? error.message : String(error)));
  }
  try {
    return await resolveSupJavServer(id, "VOE");
  } catch (error) {
    errors.push("VOE: " + (error && error.message ? error.message : String(error)));
  }
  throw kino.error("unavailable", "Fallaron los reproductores SupJAV: " + errors.join(" | "));
}

export async function resolve(ref) {
  await null;
  if (String(ref || "").startsWith("sj~")) return resolveSupJavAuto(String(ref).slice(3));
  let slug = String(ref || "").trim();
  const um = slug.match(/\/v\/([a-zA-Z0-9_-]+)/);
  if (um) slug = um[1];
  slug = slug.replace(/^\/+/, "").split("/").pop();
  if (!slug) throw kino.error("not_found");

  const pageUrl = "/" + LANG + "/v/" + encodeURIComponent(slug);
  const html = await fetchText(pageUrl);

  const hash = extractEmbedHash(html);
  if (!hash) {
    throw kino.error("unavailable", "no se encontró el embed del video", {
      userMessage: "No se pudo obtener el enlace de reproducción de este título.",
    });
  }

  // Stream URLs are short-lived and CDN hosts rotate. One retry helps when the
  // first ticket points at a dead edge (intermittent load_manifest 404).
  let media = null;
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      media = await streamFromHash(hash);
      if (media && media.stream) break;
    } catch (e) {
      lastErr = e;
      media = null;
    }
  }
  if (!media || !media.stream) {
    if (lastErr) throw lastErr;
    throw kino.error("unavailable", "sin media.stream");
  }

  const masterUrl = media.stream;
  const referer = "https://sadie-shop.site/e/" + hash;
  const poster = posterForSlug(slug);

  return {
    url: masterUrl,
    mime: "application/vnd.apple.mpegurl",
    headers: {
      Referer: referer,
      "User-Agent": UA,
    },
    poster: poster,
  };
}
// ---- Interfaz VeoJav ---------------------------------------------------------
// Primera etapa: 123AV es la única fuente conectada. Las demás quedan visibles
// para integrar sus buscadores y reproductores posteriormente.

async function searchSupJav(query) {
  const q = String(query || "").trim();
  if (!q) return [];
  const url = "https://supjav.com/?s=" + encodeURIComponent(q);
  const response = await kino.fetch(url, { headers: headers() });
  if (response.status === 429) throw kino.error("rate_limited", "SupJAV limitó las peticiones.");
  if (response.status === 404) throw kino.error("not_found", "No se encontró la búsqueda en SupJAV.");
  if (!response.ok) throw kino.error("unavailable", "SupJAV respondió " + response.status);
  const html = await response.text();
  if (!html) throw kino.error("unavailable", "SupJAV no devolvió HTML de búsqueda.");

  const items = [];
  const seen = Object.create(null);
  const linkRe = /<a\b([^>]*?)href\s*=\s*(["'])([^"']*?)(\d+)\.html(?:[?#][^"']*)?\2([^>]*)>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = linkRe.exec(html)) !== null) {
    const id = m[4];
    if (seen[id]) continue;
    const attrs = (m[1] || "") + " " + (m[5] || "");
    const inner = m[6] || "";
    const cardStart = Math.max(html.lastIndexOf('<div class="post', m.index), html.lastIndexOf("<article", m.index), m.index - 1400);
    const around = html.slice(cardStart, Math.min(html.length, m.index + 1600));
    const titleAttr = attrs.match(/\btitle\s*=\s*(["'])(.*?)\1/i);
    const heading = around.match(/<(?:h[1-6]|strong)[^>]*>([\s\S]*?)<\/(?:h[1-6]|strong)>/i);
    const title = decodeEntities(stripTags((titleAttr && titleAttr[2]) || (heading && heading[1]) || inner)).trim();
    const imageTag = (around.match(/<(?:img|source)\b[^>]*>/gi) || []).find(function (tag) {
      return /\b(?:data-original|data-src|src)\s*=/i.test(tag);
    });
    const imageMatch = imageTag && (
      imageTag.match(/\bdata-original\s*=\s*(["'])(.*?)\1/i) ||
      imageTag.match(/\bdata-src\s*=\s*(["'])(.*?)\1/i) ||
      imageTag.match(/\bsrc\s*=\s*(["'])(.*?)\1/i)
    );
    let poster = imageMatch ? decodeEntities(imageMatch[2]).trim() : undefined;
    if (poster && /^data:/i.test(poster)) poster = undefined;
    if (poster && poster.startsWith("//")) poster = "https:" + poster;
    else if (poster && poster.startsWith("/")) poster = "https://supjav.com" + poster;
    seen[id] = true;
    const ref = "sj~" + id;
    items.push({
      id: ref,
      ref,
      title: title || ("SupJAV " + id),
      kind: "movie",
      poster,
      backdrop: poster,
      adult: true
    });
  }
  return items;
}

let veoJavRowsCache = null;
let veoJavGenresCache = null;

async function getGenres() {
  const html = await fetchText("/" + LANG + "/genres");
  const genres = [];
  const seen = Object.create(null);
  const re = /<a\b[^>]*href=["']\/(?:[a-z]{2}\/)?genres\/([^"'?#]+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const slug = String(m[1] || "").trim();
    const raw = decodeEntities(stripTags(m[2] || ""));
    const title = raw.replace(/\s+[\d,\.\s]+$/, "").trim();
    if (!slug || !title || seen[slug]) continue;
    seen[slug] = true;
    genres.push({ slug: slug, title: title });
  }
  return genres;
}

export async function screen({ state = {}, device = "phone", size = "compact" } = {}) {
  const isTv = device === "tv";
  const cols = isTv ? 6 : ({ compact: 3, medium: 4, expanded: 5 }[size] || 3);
  const section = state.section === "genres" ? "genres" : "catalog";
  const activeSource = state.activeSource === "supjav" ? "supjav" : "123av";
  const results = activeSource === "supjav"
    ? (Array.isArray(state.supjavResults) ? state.supjavResults : [])
    : (Array.isArray(state.results) ? state.results : []);
  const genreItems = Array.isArray(state.genreItems) ? state.genreItems : [];
  let genresError = false;

  let rows = veoJavRowsCache;
  if (section === "catalog" && !state.searched && !rows) {
    try {
      rows = await home();
      veoJavRowsCache = rows;
    } catch (e) {
      log("VeoJav: catálogo en pantalla fallido", e.message);
      rows = [];
    }
  }

  let genres = veoJavGenresCache || [];
  if (section === "genres" && !veoJavGenresCache) {
    try {
      genres = await getGenres();
      veoJavGenresCache = genres;
    } catch (e) {
      log("VeoJav: carga de géneros fallida", e.message);
      genresError = true;
    }
  }

  let bodyChildren = [];
  if (results.length) {
    bodyChildren = [
      {
        type: "Row",
        padding: 16,
        gap: 8,
        children: [
          { type: "Text", text: results.length + " resultados", style: "h4", flex: 1 },
          { type: "TextButton", labelText: "Limpiar", labelTextEn: "Clear", onPressed: "clear-search" }
        ]
      },
      { type: "titleGrid", columns: cols, items: results, done: true }
    ];
  } else if (state.searched) {
    bodyChildren = [
      {
        type: "emptyState",
        title: "Sin resultados",
        titleEn: "No results",
        text: "Prueba con otro término.",
        textEn: "Try a different search."
      },
      {
        type: "Row",
        mainAxisAlignment: "center",
        children: [
          { type: "TextButton", labelText: "Limpiar búsqueda", labelTextEn: "Clear search", onPressed: "clear-search" }
        ]
      }
    ];
  } else if (section === "catalog") {
    for (const row of (rows || [])) {
      bodyChildren.push({
        type: "titleRail",
        title: row.title,
        items: row.items,
        size: "medium"
      });
    }
    if (!bodyChildren.length) bodyChildren.push({ type: "loading" });
  } else if (state.selectedGenre) {
    bodyChildren = [
      {
        type: "Row",
        padding: 16,
        gap: 8,
        children: [
          { type: "IconButton", icon: "arrow_back", labelText: "Volver", labelTextEn: "Back", onPressed: "back-genres" },
          { type: "Text", text: state.selectedGenreTitle || "Género", style: "h3", flex: 1 }
        ]
      },
      genreItems.length
        ? { type: "titleGrid", columns: cols, items: genreItems, done: !state.genreNext }
        : { type: "emptyState", title: "Sin títulos", titleEn: "No titles", text: "Este género no tiene contenido disponible.", textEn: "This genre has no content available." }
    ];
    if (state.genreNext) {
      bodyChildren.push({
        type: "Row",
        mainAxisAlignment: "center",
        children: [
          { type: "TextButton", labelText: state.genreLoadingMore ? "Cargando..." : "Cargar más", labelTextEn: "Load more", onPressed: "genre-more" }
        ]
      });
    }
  } else if (genres.length) {
    bodyChildren = [
      { type: "Text", text: "Explorar por género", textEn: "Browse by genre", style: "h4", padding: 16 },
      {
        type: "Column",
        gap: 4,
        children: genres.map(g => ({
          type: "TextButton",
          labelText: g.title,
          labelTextEn: g.title,
          onPressed: { event: "genre", arg: g.slug }
        }))
      }
    ];
  } else if (genresError) {
    bodyChildren = [
      { type: "Text", text: "No se pudieron cargar los géneros.", style: "body" },
      { type: "TextButton", labelText: "Reintentar", labelTextEn: "Retry", onPressed: "retry-genres" }
    ];
  } else {
    bodyChildren = [{ type: "loading" }];
  }

  if (state.searched) {
    const sourceTabs = {
      type: "Row",
      padding: 12,
      gap: 8,
      children: [
        { type: "TextButton", labelText: state.activeSource === "123av" ? "✓ 123AV" : "123AV", labelTextEn: state.activeSource === "123av" ? "✓ 123AV" : "123AV", onPressed: { event: "source", arg: "123av" } },
        { type: "TextButton", labelText: state.activeSource === "supjav" ? "✓ SupJav" : "SupJav", labelTextEn: state.activeSource === "supjav" ? "✓ SupJav" : "SupJav", onPressed: { event: "source", arg: "supjav" } }
      ]
    };
    bodyChildren.unshift(sourceTabs);
  }

  return {
    type: "Scaffold",
    appBar: {
      type: "AppBar",
      dense: true,
      mergeWithKinoBar: true,
      title: "VeoJav",
      titleEn: "VeoJav",
      leading: {
        type: "IconButton",
        icon: "close",
        labelText: "Cerrar VeoJav",
        labelTextEn: "Close VeoJav",
        onPressed: { event: "close-screen" }
      },
      ...(isTv ? {
        bottom: {
          type: "tabs",
          tabs: [
            { value: "catalog", label: "Catálogo" },
            { value: "genres", label: "Géneros" }
          ],
          value: section,
          onChange: "section",
          divider: false
        }
      } : {}),
      actions: [
        {
          type: "IconButton",
          icon: "search",
          labelText: "Buscar",
          labelTextEn: "Search",
          onPressed: { event: "open-search" }
        },
        {
          type: "IconButton",
          icon: "refresh",
          labelText: "Actualizar catálogo",
          labelTextEn: "Refresh catalog",
          onPressed: "refresh-catalog"
        }
      ]
    },
    ...(!isTv ? {
      bottomNavigationBar: {
        type: "NavigationBar",
        value: section,
        onChanged: "section",
        items: [
          { key: "catalog", icon: "home", label: "Catálogo", labelEn: "Catalog" },
          { key: "genres", icon: "list", label: "Géneros", labelEn: "Genres" }
        ]
      }
    } : {}),
    body: {
      type: "SingleChildScrollView",
      children: [
        ...(state.searchOpen ? [{
          type: "Column",
          padding: 12,
          gap: 0,
          children: [{
            type: "TextField",
            autofocus: false,
            key: "query",
            value: state.query || "",
            hintText: "Buscar títulos en 123AV...",
            hintTextEn: "Search titles on 123AV...",
            onChange: "typed",
            onSubmit: "search",
            trailingIcon: "search",
            trailingLabel: "Buscar",
            trailingLabelEn: "Search",
            onTrailingTap: "search"
          }]
        }] : []),
        {
          type: "Column",
          fill: true,
          align: "stretch",
          gap: 16,
          children: bodyChildren
        }
      ]
    }
  };
}

export async function screenEvent({ name, value, arg, state = {} } = {}) {
  if (name === "section") {
    return {
      state: {
        ...state,
        section: value === "genres" ? "genres" : "catalog",
        results: [],
        searched: false,
        selectedGenre: null,
        selectedGenreTitle: "",
        genreItems: [],
        genreNext: null,
        genreLoadingMore: false
      }
    };
  }

  if (name === "genre") {
    const slug = String(arg || "");
    if (!slug) return null;
    try {
      const path = "/" + LANG + "/genres/" + slug;
      const result = await browse(path);
      const selected = (veoJavGenresCache || []).find(g => g.slug === slug);
      return {
        state: {
          ...state,
          section: "genres",
          selectedGenre: slug,
          selectedGenreTitle: selected ? selected.title : slug,
          genreItems: result.items || [],
          genrePath: path,
          genreNext: result.next || null,
          genreLoadingMore: false
        }
      };
    } catch (e) {
      log("VeoJav: carga del género fallida", e.message);
      return { toast: "No se pudo cargar ese género." };
    }
  }

  if (name === "back-genres") {
    return {
      state: {
        ...state,
        selectedGenre: null,
        selectedGenreTitle: "",
        genreItems: [],
        genreNext: null,
        genreLoadingMore: false
      }
    };
  }

  if (name === "genre-more") {
    if (state.genreLoadingMore || !state.genreNext || !state.genrePath) return null;
    try {
      const result = await browse(state.genrePath, state.genreNext);
      const current = Array.isArray(state.genreItems) ? state.genreItems : [];
      const seen = new Set(current.map(item => item.id || item.ref || item.title));
      const added = (result.items || []).filter(item => {
        const key = item.id || item.ref || item.title;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      return {
        state: {
          ...state,
          genreItems: current.concat(added),
          genreNext: result.next || null,
          genreLoadingMore: false
        }
      };
    } catch (e) {
      log("VeoJav: paginación del género fallida", e.message);
      return { state: { ...state, genreLoadingMore: false }, toast: "No se pudieron cargar más títulos." };
    }
  }

  if (name === "retry-genres") {
    veoJavGenresCache = null;
    return { state: { ...state, selectedGenre: null, genreItems: [], genreNext: null } };
  }

  if (name === "close-screen") {
    return { close: true };
  }

  if (name === "open-search") {
    return { state: { ...state, searchOpen: true }, focus: "query" };
  }

  if (name === "source") {
    const selectedSource = value || arg;
    if (selectedSource !== "123av" && selectedSource !== "supjav") return null;
    if (selectedSource === "123av") {
      return { state: { ...state, activeSource: "123av" } };
    }
    const query = String(state.query || "").trim();
    if (!query) return { state: { ...state, activeSource: "supjav" } };
    if (state.supjavQuery === query && Array.isArray(state.supjavResults)) {
      return { state: { ...state, activeSource: "supjav" } };
    }
    try {
      const items = await searchSupJav(query);
      return {
        state: {
          ...state,
          activeSource: "supjav",
          supjavResults: items,
          supjavQuery: query,
          searched: true
        }
      };
    } catch (e) {
      return {
        state: { ...state, activeSource: "supjav", supjavResults: [], supjavQuery: query, searched: true },
        toast: "No se pudo completar la búsqueda en SupJAV."
      };
    }
  }

  if (name === "typed") {
    return { state: { ...state, query: value || "" } };
  }

  if (name === "search") {
    const query = String(state.query || "").trim();
    if (!query) return { toast: "Escribe un título para buscar." };

    try {
      const found = await search({ q: query });
      const items = Array.isArray(found)
        ? found
        : (found && Array.isArray(found.items) ? found.items : []);

      return {
        state: {
          ...state,
          activeSource: "123av",
          query,
          results: items,
          supjavResults: [],
          supjavQuery: "",
          searched: true
        }
      };
    } catch (e) {
      log("VeoJav: búsqueda fallida", e.message);
      return {
        state: { ...state, results: [], searched: true },
        toast: "No se pudo completar la búsqueda en 123AV."
      };
    }
  }

  if (name === "clear-search") {
    return {
      state: {
        ...state,
        query: "",
        results: [],
        supjavResults: [],
        supjavQuery: "",
        searched: false
      }
    };
  }

  if (name === "refresh-catalog") {
    veoJavRowsCache = null;
    return {
      state: { ...state, results: [], searched: false },
      toast: "Catálogo actualizado al volver a cargar."
    };
  }

  return null;
}