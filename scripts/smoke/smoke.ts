/**
 * Röktest från början till slut mot en riktig Supabase (lokal stack i CI). Två anonyma spelare startar omgångar,
 * spelar, laddar om med samma nyckel, försöker fuska och läser varandras data. En bedömare bedömer ett val.
 *
 * Kör: node --experimental-strip-types scripts/smoke/smoke.ts
 * Miljö: API_URL, ANON_KEY (eller PUBLISHABLE_KEY), SERVICE_ROLE_KEY (eller SECRET_KEY).
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { CONTENT_VERSION, course } from "../../packages/content/src/index.ts";

const URL = process.env.SUPABASE_URL ?? process.env.API_URL ?? "";
const ANON = process.env.SUPABASE_ANON_KEY ?? process.env.ANON_KEY ?? process.env.PUBLISHABLE_KEY ?? "";
const SERVICE =
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SERVICE_ROLE_KEY ?? process.env.SECRET_KEY ?? "";
if (!URL || !ANON || !SERVICE) throw new Error("Saknar API_URL, ANON_KEY eller SERVICE_ROLE_KEY");

let failures = 0;
function check(ok: unknown, what: string, detail?: unknown) {
  if (ok) console.log(`ok   ${what}`);
  else {
    failures += 1;
    console.log(`FAIL ${what}`, detail === undefined ? "" : JSON.stringify(detail));
  }
}

async function fn(c: SupabaseClient, path: string, body: unknown): Promise<{ status: number; data: any }> {
  const { data } = await c.auth.getSession();
  const res = await fetch(`${URL}/functions/v1/${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: ANON,
      Authorization: `Bearer ${data.session?.access_token}`,
    },
    body: JSON.stringify(body),
  });
  return { status: res.status, data: await res.json().catch(() => null) };
}

async function player(): Promise<SupabaseClient> {
  const c = createClient(URL, ANON, { auth: { persistSession: false } });
  const { error } = await c.auth.signInAnonymously();
  if (error) throw error;
  return c;
}

// Den första förfrågan efter start kan komma medan funktionen laddas om. Försök några gånger.
let health: { content?: string } = {};
for (let i = 0; i < 5; i++) {
  const r = await fetch(`${URL}/functions/v1/health`);
  if (r.ok) {
    health = await r.json();
    break;
  }
  await new Promise((res) => setTimeout(res, 2000));
}
check(health.content === CONTENT_VERSION, "hälsokontrollen svarar med samma innehållsversion", health);

const a = await player();
const b = await player();

const start = await fn(a, "play/start", { course_id: course.id, content_version: CONTENT_VERSION });
check(start.status === 200 && start.data.events.length === 0, "A startar en omgång", start);
const id = start.data.id as string;

const again = await fn(a, "play/start", { course_id: course.id, content_version: CONTENT_VERSION });
check(again.data.id === id, "att starta igen ger samma omgång");

const old = await fn(a, "play/start", { course_id: course.id, content_version: "1999-01-01.1" });
check(old.status === 409, "en inaktuell app får besked om att ladda om", old);

const e0 = await fn(a, "play/event", {
  playthrough_id: id,
  idempotency_key: "smoke-nyckel-0",
  event: { kind: "choose", seq: 0, choice: "fraga" },
});
check(e0.status === 200 && e0.data.events.length === 1, "A gör ett val", e0);

const dup = await fn(a, "play/event", {
  playthrough_id: id,
  idempotency_key: "smoke-nyckel-0",
  event: { kind: "choose", seq: 0, choice: "fraga" },
});
check(
  dup.status === 200 && dup.data.events.length === 1,
  "samma nyckel en gång till sparas inte två gånger",
  dup,
);

const stale = await fn(a, "play/event", {
  playthrough_id: id,
  idempotency_key: "smoke-nyckel-x",
  event: { kind: "choose", seq: 0, choice: "fraga" },
});
check(stale.status === 409, "ett gammalt nummer avvisas", stale);

const cheat = await fn(a, "play/event", {
  playthrough_id: id,
  idempotency_key: "smoke-nyckel-c",
  event: { kind: "choose", seq: 1, choice: "ratta" },
});
check(cheat.status === 422, "ett val som inte finns i scenen avvisas", cheat);

const e1 = await fn(a, "play/event", {
  playthrough_id: id,
  idempotency_key: "smoke-nyckel-1",
  event: {
    kind: "choose",
    seq: 1,
    choice: "till_lin",
    picks: { lage: "osaker", kalla: "vi", begaran: "paus", lofte: "tid" },
    reflection: "Ge Lin tid att välja.",
  },
});
check(e1.status === 200 && e1.data.events.length === 2, "A skickar ett sammansatt meddelande", e1);

const { data: mine } = await a.from("playthrough_event").select("seq").eq("playthrough_id", id);
check(mine?.length === 2, "A läser sina egna händelser direkt");

const { data: theirs } = await b.from("playthrough_event").select("seq").eq("playthrough_id", id);
check((theirs ?? []).length === 0, "B ser inga av A:s händelser");
const steal = await fn(b, "play/event", {
  playthrough_id: id,
  idempotency_key: "smoke-nyckel-b",
  event: { kind: "choose", seq: 2, choice: "bada" },
});
check(steal.status === 404, "B kan inte spela A:s omgång", steal);

const { error: direct } = await a.from("playthrough_event").insert({
  playthrough_id: id,
  seq: 2,
  event: {},
  idempotency_key: "smoke-direkt",
});
check(direct, "A kan inte skriva händelser direkt");

// Bedömaren
const r = await player();
const notYet = await fn(r, "rate/status", {});
check(notYet.data.is_rater === false, "en vanlig spelare är inte bedömare");
const admin = createClient(URL, SERVICE, { auth: { persistSession: false } });
await admin.from("rater").insert({ user_id: notYet.data.user_id, note: "röktest" });
const next = await fn(r, "rate/next", {});
check(
  next.data.item && !("engine_levels" in next.data.item),
  "bedömaren får ett val utan motorns bedömning",
  next,
);
check(next.data.item?.reflection === "Ge Lin tid att välja.", "motiveringen följer med");
const levels = Object.fromEntries(next.data.item.criteria.map((c: { key: string }) => [c.key, "visat"]));
const sub = await fn(r, "rate/submit", { item_id: next.data.item.id, levels, note: "" });
check(sub.status === 200, "bedömningen sparas", sub);

// Profil, samtycke och spår
const tyst = await fn(b, "konto/spar", { session: "smoke-besok-1", rader: [{ kind: "vy", target: "hem" }] });
check(tyst.data?.sparade === 0, "utan samtycke sparas inget spår", tyst);
const prof = await fn(b, "konto/profil/spara", { visningsnamn: "Röktest", samtycke: true });
check(
  prof.data?.profil?.samtycke === true && prof.data.profil.visningsnamn === "Röktest",
  "B sparar sin profil",
  prof,
);
const spar = await fn(b, "konto/spar", {
  session: "smoke-besok-1",
  rader: [
    { kind: "vy", target: "hem" },
    { kind: "scen", scene: "S1.start" },
  ],
});
check(spar.data?.sparade === 2, "med samtycke sparas spåret", spar);
const felkod = await fn(b, "konto/profil/spara", { gruppkod: "FINNSINTE" });
check(felkod.status === 404, "en okänd gruppkod avvisas", felkod);
const { data: syns } = await a.from("profil").select("user_id");
check((syns ?? []).length === 0, "A ser inte B:s profil");

// Administratören
const inteAdmin = await fn(b, "admin/oversikt", {});
check(inteAdmin.status === 404, "en spelare får ingen översikt", inteAdmin);
const ad = await player();
const adStatus = await fn(ad, "admin/status", {});
await admin.from("admin_user").insert({ user_id: adStatus.data.user_id, note: "röktest" });
const grupp = await fn(ad, "admin/grupp", { namn: "Röktest" });
check(/^[A-Z2-9]{6}$/.test(grupp.data?.grupp?.kod ?? ""), "administratören skapar en grupp", grupp);
const med = await fn(b, "konto/profil/spara", { gruppkod: grupp.data?.grupp?.kod });
check(med.data?.profil?.grupp?.namn === "Röktest", "B går med i gruppen", med);
const ov = await fn(ad, "admin/oversikt", { dagar: 7 });
check(ov.status === 200 && ov.data.nyckeltal.spelare >= 2, "administratören får översikten", ov.status);
check(!JSON.stringify(ov.data).includes("Ge Lin tid att välja."), "fritexter följer inte med i översikten");
const bid = (await b.auth.getSession()).data.session?.user.id;
const pers = await fn(ad, "admin/person", { user_id: bid });
check(pers.status === 200 && pers.data.besok.length === 1, "administratören ser B:s besök", pers.status);
const raterAdmin = await fn(r, "admin/status", {});
await admin.from("admin_user").insert({ user_id: raterAdmin.data.user_id, note: "bedömare" });
const blind = await fn(r, "admin/oversikt", {});
check(blind.status === 404, "en bedömare kan inte vara administratör", blind.status);

const del = await fn(a, "play/delete-mine", {});
check(del.status === 200, "A raderar sina uppgifter");
const { data: gone } = await a.from("playthrough").select("id");
check((gone ?? []).length === 0, "A:s omgångar är borta");

if (failures) {
  console.log(`${failures} fel`);
  process.exit(1);
}
console.log("Röktestet gick igenom.");
