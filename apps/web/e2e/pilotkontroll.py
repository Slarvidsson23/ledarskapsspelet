# Pilotkontroll: ny start, gamla länkar, omladdning, smal skärm (320 och 390 px), bara tangentbord och axe
# (WCAG 2.2 AA) i varje vy. Kör mot en lokal förhandsvisning eller mot den publicerade sidan:
#
#   pnpm --filter web build && pnpm --filter web exec vite preview --port 4173 &
#   npm i --prefix /tmp/axe axe-core@4 && pip install playwright && playwright install chromium
#   AXE=/tmp/axe/node_modules/axe-core/axe.min.js python3 apps/web/e2e/pilotkontroll.py
#
# Ersätter inte prov med en riktig skärmläsare eller riktiga telefoner (se docs/testprotokoll.md).
import asyncio, json
from playwright.async_api import async_playwright
import os, sys
AXE = open(os.environ.get("AXE", "node_modules/axe-core/axe.min.js")).read()
URL = os.environ.get("URL", "http://localhost:4173/")
fynd = []
def f(kat, text): fynd.append((kat, text)); print(f"[{kat}] {text}")

async def axe(pg, namn):
    await pg.add_script_tag(content=AXE)
    r = await pg.evaluate("async () => (await axe.run(document, {runOnly: ['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(v => ({id: v.id, impact: v.impact, n: v.nodes.length, ex: v.nodes[0].target.join(' '), sum: v.nodes[0].failureSummary.slice(0,160)}))")
    for v in r: f("axe", f"{namn}: {v['id']} ({v['impact']}, {v['n']} st) t.ex. {v['ex']} — {v['sum']}")

async def overflow(pg, namn, w):
    sw = await pg.evaluate("document.documentElement.scrollWidth")
    if sw > w: 
        el = await pg.evaluate(f"[...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > {w}+1).slice(0,3).map(e => e.tagName + '.' + e.className).join(', ')")
        f("bredd", f"{namn} vid {w}px: scrollWidth {sw}. Bredast: {el}")

VYER = ["hem", "aterblick", "utveckling", "allaval", "profil", "register", "losblad", "kurser", "evidens", "evidens-22", "begrepp", "begrepp-mandat", "om", "admin"]
TEMAN = ["papper", "nattbla", "kvall"]

async def vy(pg, h):
    await pg.evaluate(f"location.hash = '{h}'"); await pg.wait_for_timeout(300)

async def vand(pg):
    # På smal skärm: vänd blad till valsidan om texten visas.
    k = pg.get_by_role("button", name="Vänd blad: läget och valen ›")
    if await k.count() and await k.first.is_visible(): await k.first.click(); await pg.wait_for_timeout(200)

async def click(pg, name):
    await pg.get_by_role("button", name=name).first.click(); await pg.wait_for_timeout(200)

KAPITEL = ["Fråga Samira hur hon vill","Be Erik ta upp Samiras fynd","Låt Samira förklara själv","Låt det vara. Den är skickad.","Låt det vara. Det har varit en lång dag.","Gå vidare till dagens arbete","Gå direkt till Lin","Gå vidare med veckan","Börja med leveransplanen","Skicka ett kort läge till Lin"]

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        # 1. Ny identitet, gammal länk, Börja, omladdning
        ctx = await b.new_context(viewport={"width":1280,"height":900}); pg = await ctx.new_page()
        fel=[]; pg.on("console", lambda m: fel.append(m.text) if m.type=="error" else None)
        await pg.goto(URL + "#profil"); await pg.wait_for_timeout(400)
        # Ex libris går att öppna utan omgång (för att logga in), med en väg till starten.
        if not await pg.get_by_role("heading", name="Konto").count(): f("start", "Ex libris utan omgång visar inte kontot")
        await axe(pg, "Ex libris utan omgång")
        await pg.get_by_role("link", name="Börja läsa").click(); await pg.wait_for_timeout(300)
        if not await pg.get_by_role("button", name="Börja").count(): f("start", "Börja läsa leder inte till startsidan")
        await axe(pg, "Startsidan")
        await click(pg, "Börja")
        if await pg.evaluate("location.hash") != "#spela": f("start", "Börja från gammal länk landar inte i #spela")
        await pg.reload(); await pg.wait_for_timeout(500)
        if not await pg.get_by_role("button", name="Fråga Samira hur hon vill").count(): f("start", "Omladdning förlorar första scenen")
        await axe(pg, "Första scenen")
        # 2. Kapitlet till knutpunkten, vyer
        for n in KAPITEL: await click(pg, n)
        await axe(pg, "Knutpunkten")
        # Design G: varje vy i alla tre färgteman.
        for tema in TEMAN:
            await pg.evaluate(f"document.documentElement.setAttribute('data-tema', '{tema}')")
            for h in VYER:
                await vy(pg, h); await axe(pg, f"{h} ({tema})")
            await vy(pg, "spela"); await axe(pg, f"Knutpunkten ({tema})")
        await pg.evaluate("document.documentElement.removeAttribute('data-tema')")
        for adr in ["labb", "person-samira", "kurs-G1", "evidens-22"]:
            await pg.goto(URL + "#" + adr); await pg.wait_for_timeout(400); await axe(pg, adr)
        await pg.get_by_role("link", name="Register").first.click(); await pg.wait_for_timeout(300)
        await pg.get_by_role("link", name="Om spelet").first.click(); await pg.wait_for_timeout(300)
        await pg.go_back(); await pg.wait_for_timeout(300)
        akt = await pg.evaluate("document.activeElement.tagName + ' ' + document.activeElement.textContent.slice(0,40)")
        if not akt.startswith("H"): f("fokus", f"Efter bakåt hamnar fokus på {akt}")
        if fel: f("konsol", "; ".join(fel[:3]))
        await ctx.close()

        # 3. Startprovet i en ny identitet
        ctx = await b.new_context(viewport={"width":1280,"height":900}); pg = await ctx.new_page()
        await pg.goto(URL); await click(pg, "Gör ett kort startprov först")
        await axe(pg, "Startprovet")
        for n in ["Börja startprovet","Fråga henne senare","Säg till chefen i dag","Säg att du lovade","Föreslå ett kort möte"]: await click(pg, n)
        await pg.reload(); await pg.wait_for_timeout(500)
        if not await pg.get_by_role("button", name="Börja kapitlet Leveransen på fredag").count(): f("start", "Omladdning i startprovet tappar läget")
        await click(pg, "Börja kapitlet Leveransen på fredag")
        if not await pg.get_by_role("button", name="Fråga Samira hur hon vill").count(): f("start", "Startprovet leder inte till kapitlet")
        await ctx.close()

        # 4. Smal skärm
        for w in [320, 390]:
            ctx = await b.new_context(viewport={"width":w,"height":740}); pg = await ctx.new_page()
            await pg.goto(URL); await overflow(pg, "Startsidan", w)
            await click(pg, "Börja"); await overflow(pg, "Första scenen", w)
            # En sida per skärm: valen ligger på nästa sida.
            if await pg.locator(".sida.hoger").is_visible(): f("smal", f"{w}px: valsidan syns samtidigt som texten")
            await vand(pg); await overflow(pg, "Valsidan", w)
            if not await pg.get_by_role("heading", name="Det du redan vet").is_visible(): f("smal", f"{w}px: Det du redan vet syns inte på valsidan")
            await click(pg, "Skriv till Lin"); await pg.wait_for_timeout(300); await overflow(pg, "Meddelandebyggaren", w)
            knapp = pg.get_by_role("button", name="Skicka").or_(pg.get_by_role("button", name="Välj i alla"))
            bb = await knapp.first.bounding_box()
            if not bb or bb["y"] > 740 or bb["y"] < 0: f("smal", f"{w}px: skicka-knappen syns inte i fönstret när byggaren är öppen (y={bb and round(bb['y'])})")
            
            await click(pg, "Tillbaka")
            for n in KAPITEL:
                await vand(pg); await click(pg, n)
            await overflow(pg, "Knutpunkten", w); 
            for h in VYER:
                await vy(pg, h); await overflow(pg, h, w)
            await ctx.close()

        # 5. Bara tangentbord
        ctx = await b.new_context(viewport={"width":1280,"height":900}); pg = await ctx.new_page()
        await pg.goto(URL)
        await pg.keyboard.press("Tab")
        forsta = await pg.evaluate("document.activeElement.textContent")
        if "Hoppa till innehållet" not in forsta: f("tangentbord", f"Första Tab hamnar på '{forsta[:40]}', inte hopplänken")
        # ta sig till Börja med Tab
        for i in range(15):
            t = await pg.evaluate("document.activeElement.textContent")
            if t.strip() == "Börja": break
            await pg.keyboard.press("Tab")
        else: f("tangentbord", "Börja nås inte med Tab")
        await pg.keyboard.press("Enter"); await pg.wait_for_timeout(400)
        # öppna byggaren med tangentbord
        for i in range(40):
            t = await pg.evaluate("document.activeElement.textContent || ''")
            if "Skriv till Lin" in t: break
            await pg.keyboard.press("Tab")
        else: f("tangentbord", "Skriv till Lin nås inte med Tab")
        await pg.keyboard.press("Enter"); await pg.wait_for_timeout(300)
        tag = await pg.evaluate("document.activeElement.type")
        if tag != "radio": f("tangentbord", f"Byggaren fokuserar {tag}, inte första svaret")
        # välj i alla delar: Tab mellan grupper, pil inom
        for i in range(6):
            await pg.keyboard.press("Space"); await pg.keyboard.press("Tab")
            if await pg.evaluate("document.activeElement.type") != "radio": break
        t = await pg.evaluate("document.activeElement.textContent || ''")
        if "Skicka" not in t: f("tangentbord", f"Efter svarsgrupperna kommer fokus till '{t[:40]}', inte Skicka")
        await pg.keyboard.press("Enter"); await pg.wait_for_timeout(400)
        ny = await pg.evaluate("document.activeElement.tagName + ' ' + (document.activeElement.textContent||'').slice(0,50)")
        print("fokus efter skickat meddelande:", ny)
        if ny.startswith("BODY"): f("fokus", "Efter att meddelandet skickats hamnar fokus på BODY")
        await ctx.close(); await b.close()
    print("\nANTAL FYND:", len(fynd))
    sys.exit(1 if fynd else 0)
asyncio.run(main())
