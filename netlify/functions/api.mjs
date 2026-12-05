import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

const USERS = () => getStore({ name: "users", consistency: "strong" });
const SESSIONS = () => getStore({ name: "sessions", consistency: "strong" });
const COMMENTS = () => getStore({ name: "comments", consistency: "strong" });
const VT = () => getStore({ name: "vt", consistency: "strong" });

const HASHES = {
  "fancontrol-setup": "22ef3094e662fb0c192517331fd478f9f78696f596d69ca391e94dd13261d3b9",
  "defraggler": "167b7192937b39e657def16ffb0fdbbab326f007747505d5c8785811d6b03ab8",
  "open-shell": "a4d2d4459de55b5e962ba2a14f7bb794170511649138173dfa72949837b48c3f",
  "rainmeter": "de6e010f8c28882bc28dcd8f319c899f34dfddec51e1e4dd4e7a23f68ebfe14d",
  "bcuninstaller": "d89c81f4dd029b4862fc6261262a4a9851a6948827af3e55d54e9a8c53b13d88",
  "windirstat": "3bd943e9f3baf8dfac1725808e8bfb5a00c67738179658326f92f086a81f3722",
  "launchy": "4271e8f3969dc11259bc2791ce89b6eb73cb36eb663872792c0c4dfa87fa1916",
  "aria2": "67d015301eef0b612191212d564c5bb0a14b5b9c4796b76454276a4d28d9b288",
  "librehardwaremonitor": "086d9f1b5a99e643edc2cfaaac16051685b551e4c5ac0b32a57c58c0e529c001",
  "cs2-window-size": "7a54451a44cf7732d1e0ecb554f7b97ff70769cf7e77e8dda635299809b4ab6c",
  "listary": "c62249e0d4d49bd3f062d55635cf6a3ab089ea8ee7f6c03947f6febfafaa0288",
  "eartrumpet": "d1602d57d862bcc67066f6912acc6e6df8ea1b6c79d3550d9d40624732be8bfc",
  "syncthing": "3ce7da770f546a8d02b65b2e7ee31f2a3b8b7c3f990ede045590cca4172ecfe1",
  "techpowerup-gpu-z": "3b15545f3edf7f2c714a32c7ee2bedd9823fee7d23a20e15f2e29cd2fee25323",
  "notepad3": "9cf68b38bcc1aa679050b9069174ab222383ba004c37bdd47056cafc71626be9",
  "smartmontools": "896337fcc253220614cf8cdbd5cf2321c5aa326a37a04160a672a281e6104c70",
  "prime95": "d9475f2ff3f4a6a701abc49a86a66126cb48abd10bda6fa87039d98fa8756bca",
  "whocrashed-home-edition": "057050931eebb9fba355bafb55e1b3ab7fe39e2975fa446371d118eb594f679f",
  "double-commander": "84290e23ceccdc5f01f65a1e636db7f76006c0d3ab91478bad1e986ad9ac520d",
  "bluestacks-installer": "e6afbce7bab03f7db8e8451daa8bec48ecd27fdffd9a47727c303a1a716ddedd",
  "nanazip": "871b9c8317ea591531c2967fcd0fa1106167e3e72f4c6e85647cb85e78d151ac",
  "explorerpatcher-setup": "2165c7d12f10b1a137472de5b64abdc64dcdd9fc31362c7ff41d7c5b57c8e9e6",
  "freecommander-xe": "374a1af03f475c6f34cc56c08801c78d84c34bd753a4a09a9aa10e78d146e879",
  "crystaldiskmark": "1a255154e116a533f86535bc362f101e32d6171604cde9b6b554335856917e5e",
  "copyq": "33585174067273b391df13c0332adb60a3797ec47bfff9c26ff7c26e7dcd85d8",
  "autohotkey": "1c732251b7fa979f243b49223c1fbde510ebce4c2ec54e0f85fb1625368095d8",
  "putty": "2213ebacf962b709411d654a40087508a694756bc4e41c5a1c24ad86596b2511",
  "sharpkeys": "cf742a814046f8587a22c70d298ae98e0df87f742c37eb3d7219154c29af2085",
  "winmerge": "a1212fd437684dcada6303834277e3f4ea27de88bda4776448dc1833ae143380",
  "multiple-roblox-instances": "3a8b9046245b5a09adba04042972a06e85c39f1a4d209dd51a6ec6f9838d4aee",
  "win11-rounded-corners": "30fe82f8975b5322a7474023c18ad7de01bc4ec2cefc444ae65d8bb3f1948d7a",
  "curl": "95e9a72971c5e84ddf601884abdcc05e7eb6c2507100133283aa79e83c8cb610",
  "winscp": "95ea85587c30ac6dd0c4b8148e16971f7854a6eee9e68298bf007566ebbe7603",
  "autoclicker": "1ce7da6f2813c2ad1d2e496be6714e08cd618e6d9fe2df26c2bd4d894c9a6ec1",
  "restic": "bba9061c3dce081701ab353ec8cb73a78be73b71a538aad560f2d1067602b7fe",
  "winrar": "b76813600ecf38a6b0d9af92d3daf3dd8a4a1830d45f5bdf863d1d533b7e8a33",
  "cs16-window-sizer": "4d7e87afad58738113da7709667b0f550363022f44841b981410aca55ad60fc8",
  "ditto": "fc354f1e9b9d2984099d4da93b4c569866dfe9bf1f590c1313e85e07f41224d3",
  "multitool-desktop": "31ce1c885fbc86856be51d3e8846d85b0be26d5682b0414c66c4959737cb2e49",
  "ventoy": "082c478e8c432e1ac653899fcf50e3a4077a2851bc6112b5ddd30545962164a9",
  "bypassing-roblox-window-size": "fb5cc24d254cae1849b00a0e6df811c9d3cb4e644b526fcd02cf4a9c772c64ac",
  "revo-uninstaller": "52aee6dfef718e36e0081ee05e0e9e0f7acc0a7829d59c998fae239ebdf8ae08",
  "crystaldiskinfo": "17cf38131d89003c666d499ccb62b5b9418b0127d7f362aeefeaa048481a8912",
  "peazip": "7c7e70f4bb64b0f8e6f088c33bb14d7791d9a7c1a762d062f3bfec1bbb8ac9d3",
  "roblox-fps-unlocker": "5b422c808903021e19b53ec9bb5fef19c8c7af6065ce4f1fa65875c92ebb2a4d",
  "wise-disk-cleaner": "84a36f245b6507d6f97b781f8d4e82f8130d8b9b115bae9f1aa002adfbead3d6",
  "progress-telerik-fiddler-classic": "b8c733bce208c395d94711dd0fe644b0a92fa613ca55b333f44d5dccaa196ef7",
  "translucenttb": "3d89c83636f5d8ac127b7dd754686957bf86dbf3dbd5d12cb3021d7d7d768d41",
  "wise-registry-cleaner": "d2b36e6a5314ca79e45f5451f990bfb1faa7d4cb6b11249c6cf884c821c686cc",
  "rufus": "8351a56c134aa6dd26a930d702cc3fd57f11ef90b17e55a8de960d5a73d46cfc",
  "roblox-installer": "8b08d45cc34d0eb39dba91c10965b36c01d0ed56344f24915c354245a9037864",
  "wget": "28068376aab98ff7747ae1792fcb902aadbadc3ef25ca0422724387984cbcd5d",
  "spacesniffer": "4fcaec94e52b19d3a53350546879e9d9798aeb5515372b40e021754bf3145a19",
  "python-manager": "002cfe4f4b63e322e9c8170cea4d7d97e3e2d18246887325f969bb75f482f4dc",
  "cpuid-cpu-z": "7109edaeffddd39b75d170d5465263185cc80103f37f49065709e91ddcecee8d",
  "vozduhan-prank": "6b1e60fc4580fcce5a9c84cd3b7fc7824c00e3a1505362bf2c59887c4aa7715d",
  "display-driver-uninstaller": "1e854c00aa7086a85559551abbfb8f0f3ebbb88a1c6126c6e7a1d0a61f25c0a1",
  "bleachbit": "a8d27535cdc53e89c21090eabca6026d32c4d385863f8dfc6fc8814bda7881c4"
};

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const hash = (password, salt) => crypto.scryptSync(password, salt, 64).toString("hex");

function tokenFrom(req) {
  const h = req.headers.get("authorization") || "";
  return h.startsWith("Bearer ") ? h.slice(7).trim() : "";
}

async function currentUser(req) {
  const token = tokenFrom(req);
  if (!token) return null;
  const session = await SESSIONS().get(`s:${token}`, { type: "json" });
  if (!session) return null;
  const age = Date.now() - (session.created || 0);
  if (age > 30 * 24 * 60 * 60 * 1000) {
    await SESSIONS().delete(`s:${token}`);
    return null;
  }
  return { login: session.login, token };
}

const validLogin = (v) => typeof v === "string" && /^[a-zA-Z0-9_-]{3,24}$/.test(v);
const validSlug = (v) => typeof v === "string" && /^[a-z0-9-]{1,60}$/.test(v);

export default async function handler(req) {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/api\/?/, "").replace(/\/$/, "");
  const method = req.method.toUpperCase();

  try {
    if (path === "register" && method === "POST") {
      const body = await req.json().catch(() => ({}));
      const login = String(body.login || "").trim();
      const password = String(body.password || "");
      if (!validLogin(login)) return json({ error: "Р›РѕРіРёРЅ: 3вЂ“24 СЃРёРјРІРѕР»Р°, Р»Р°С‚РёРЅРёС†Р°, С†РёС„СЂС‹, _ Рё -" }, 400);
      if (password.length < 6) return json({ error: "РџР°СЂРѕР»СЊ РґРѕР»Р¶РµРЅ Р±С‹С‚СЊ РЅРµ РєРѕСЂРѕС‡Рµ 6 СЃРёРјРІРѕР»РѕРІ" }, 400);
      const key = `u:${login.toLowerCase()}`;
      if (await USERS().get(key, { type: "json" })) return json({ error: "РўР°РєРѕР№ Р»РѕРіРёРЅ СѓР¶Рµ Р·Р°РЅСЏС‚" }, 409);
      const salt = crypto.randomBytes(16).toString("hex");
      await USERS().setJSON(key, { login, salt, hash: hash(password, salt), created: Date.now() });
      const token = crypto.randomBytes(32).toString("hex");
      await SESSIONS().setJSON(`s:${token}`, { login, created: Date.now() });
      return json({ ok: true, login, token });
    }

    if (path === "login" && method === "POST") {
      const body = await req.json().catch(() => ({}));
      const login = String(body.login || "").trim();
      const password = String(body.password || "");
      const rec = await USERS().get(`u:${login.toLowerCase()}`, { type: "json" });
      if (!rec) return json({ error: "РќРµРІРµСЂРЅС‹Р№ Р»РѕРіРёРЅ РёР»Рё РїР°СЂРѕР»СЊ" }, 401);
      const candidate = Buffer.from(hash(password, rec.salt), "hex");
      const expected = Buffer.from(rec.hash, "hex");
      if (candidate.length !== expected.length || !crypto.timingSafeEqual(candidate, expected)) {
        return json({ error: "РќРµРІРµСЂРЅС‹Р№ Р»РѕРіРёРЅ РёР»Рё РїР°СЂРѕР»СЊ" }, 401);
      }
      const token = crypto.randomBytes(32).toString("hex");
      await SESSIONS().setJSON(`s:${token}`, { login: rec.login, created: Date.now() });
      return json({ ok: true, login: rec.login, token });
    }

    if (path === "logout" && method === "POST") {
      const token = tokenFrom(req);
      if (token) await SESSIONS().delete(`s:${token}`);
      return json({ ok: true });
    }

    if (path === "me" && method === "GET") {
      const user = await currentUser(req);
      return user ? json({ ok: true, login: user.login }) : json({ ok: false }, 401);
    }

    if (path === "comments" && method === "GET") {
      const slug = url.searchParams.get("slug") || "";
      if (!validSlug(slug)) return json({ error: "РќРµРІРµСЂРЅР°СЏ РїСЂРѕРіСЂР°РјРјР°" }, 400);
      const { blobs } = await COMMENTS().list({ prefix: `c:${slug}:` });
      const items = [];
      for (const b of blobs) {
        const c = await COMMENTS().get(b.key, { type: "json" });
        if (c) items.push({ login: c.login, text: c.text, ts: c.ts });
      }
      items.sort((a, b) => a.ts - b.ts);
      return json({ ok: true, comments: items });
    }

    if (path === "comments" && method === "POST") {
      const user = await currentUser(req);
      if (!user) return json({ error: "Р’РѕР№РґРёС‚Рµ, С‡С‚РѕР±С‹ РѕСЃС‚Р°РІРёС‚СЊ РєРѕРјРјРµРЅС‚Р°СЂРёР№" }, 401);
      const body = await req.json().catch(() => ({}));
      const slug = String(body.slug || "");
      const text = String(body.text || "").trim();
      if (!validSlug(slug)) return json({ error: "РќРµРІРµСЂРЅР°СЏ РїСЂРѕРіСЂР°РјРјР°" }, 400);
      if (text.length < 1) return json({ error: "РљРѕРјРјРµРЅС‚Р°СЂРёР№ РїСѓСЃС‚РѕР№" }, 400);
      if (text.length > 600) return json({ error: "РќРµ Р±РѕР»СЊС€Рµ 600 СЃРёРјРІРѕР»РѕРІ" }, 400);
      const key = `c:${slug}:${Date.now().toString(36)}${crypto.randomBytes(3).toString("hex")}`;
      await COMMENTS().setJSON(key, { login: user.login, text, ts: Date.now(), slug });
      return json({ ok: true });
    }

    if (path === "vt" && method === "GET") {
      const slug = url.searchParams.get("slug") || "";
      const hash = HASHES[slug];
      if (!hash) return json({ error: "Нет такого файла" }, 404);
      const cached = await VT().get(`v:${hash}`, { type: "json" });
      if (cached && Date.now() - (cached.ts || 0) < 24 * 60 * 60 * 1000) {
        return json(Object.assign({ ok: true, cached: true }, cached));
      }
      const key = process.env.VT_API_KEY;
      if (!key) return json({ error: "Ключ VirusTotal не настроен" }, 503);
      const res = await fetch(`https://www.virustotal.com/api/v3/files/${hash}`, {
        headers: { "x-apikey": key },
      });
      if (res.status === 404) {
        const data = { known: false, ts: Date.now() };
        await VT().setJSON(`v:${hash}`, data);
        return json(Object.assign({ ok: true }, data));
      }
      if (!res.ok) return json({ error: "VirusTotal ответил " + res.status }, 502);
      const body = await res.json();
      const stats = body?.data?.attributes?.last_analysis_stats || null;
      const data = {
        known: true,
        stats,
        permalink: `https://www.virustotal.com/gui/file/${hash}`,
        ts: Date.now(),
      };
      await VT().setJSON(`v:${hash}`, data);
      return json(Object.assign({ ok: true }, data));
    }

    if (path === "counts" && method === "GET") {
      const slugs = (url.searchParams.get("slugs") || "").split(",").filter(validSlug).slice(0, 60);
      const counts = {};
      for (const s of slugs) {
        const { blobs } = await COMMENTS().list({ prefix: `c:${s}:` });
        counts[s] = blobs.length;
      }
      return json({ ok: true, counts });
    }

    return json({ error: "РќРµ РЅР°Р№РґРµРЅРѕ" }, 404);
  } catch (err) {
    return json({ error: "РћС€РёР±РєР° СЃРµСЂРІРµСЂР°: " + (err?.message || "unknown") }, 500);
  }
}

export const config = { path: "/api/*" };



