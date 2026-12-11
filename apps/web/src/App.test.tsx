import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App.tsx";
import { localBackend } from "./lib/backend.ts";
import { CONTENT_VERSION, course } from "@ledarskapsspelet/content";

beforeEach(() => {
  localStorage.clear();
  history.replaceState(null, "", "/");
});
afterEach(cleanup);

describe("en genomspelning i webbläsaren", () => {
  it("den som väljer idrott börjar i sin verksamhet, med en övning på nivå 1", async () => {
    const user = userEvent.setup();
    render(<App backend={localBackend()} />);
    await user.click(await screen.findByRole("button", { name: "Idrott och lag" }));
    expect(screen.getByRole("button", { name: "Börja med kapitlet" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Börja i idrott och lag" }));
    expect(await screen.findByRole("heading", { name: "Efter träningen" })).toBeInTheDocument();
    const sparad = JSON.parse(localStorage.getItem(Object.keys(localStorage)[0]!)!);
    expect(sparad.events.map((e: { kind: string }) => e.kind)).toEqual(["start", "verksamhet"]);
  });

  it("startar, sätter ihop ett meddelande och minns valet efter omladdning", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App backend={localBackend()} />);
    await user.click(await screen.findByRole("button", { name: "Börja" }));
    expect(await screen.findByRole("heading", { name: "Rapporten till Hallbergs" })).toHaveFocus();

    await user.click(screen.getByRole("button", { name: /Fråga Samira hur hon vill/ }));
    expect(await screen.findByText(/Om jag har fel vill jag vara fel i lugn och ro/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Skriv till Lin/ }));
    const send = screen.getByRole("button", { name: /Välj i alla 4 delar/ });
    expect(send).toBeDisabled();
    await user.click(screen.getByLabelText(/Vi har två avvikelser i oktober/));
    await user.click(screen.getByLabelText(/Vi i leveransgruppen har sett det/));
    await user.click(screen.getByLabelText(/pausa godkännandet till 15.30/));
    await user.click(screen.getByLabelText(/Jag återkommer senast 15.20/));
    expect(screen.getByText(/Vi i leveransgruppen har sett det\. Kan du pausa/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Skicka" }));

    expect(await screen.findByRole("heading", { name: "Lins svar" })).toBeInTheDocument();
    const side = screen.getByRole("complementary", { name: "Läget" });
    expect(within(side).getByText("ge Lin besked om kontrollen")).toBeInTheDocument();

    unmount();
    render(<App backend={localBackend()} />);
    expect(await screen.findByRole("heading", { name: "Lins svar" })).toBeInTheDocument();
  });

  it("återblicken visar bedömningen vid valet, och profilen säger när underlag saknas", async () => {
    const user = userEvent.setup();
    render(<App backend={localBackend()} />);
    await user.click(await screen.findByRole("button", { name: "Börja" }));
    await user.click(await screen.findByRole("button", { name: /Be Erik ta upp Samiras fynd/ }));
    await user.click(screen.getByRole("link", { name: "Resan" }));
    await user.click(await screen.findByRole("link", { name: "Återblick" }));
    expect(await screen.findByText(/Du bad Erik ta upp Samiras fynd/)).toBeInTheDocument();
    expect(screen.getAllByText("Ännu ej visat").length).toBeGreaterThan(0);
    await user.click(screen.getByRole("link", { name: "Översikt" }));
    await screen.findByRole("heading", { name: "Kriteriekartan" });
    expect(screen.getAllByText("Otillräckligt underlag").length).toBeGreaterThan(0);
  });

  it("ledtråd och omval finns i övningen och registreras som stöd", async () => {
    const user = userEvent.setup();
    render(<App backend={localBackend()} />);
    await user.click(await screen.findByRole("button", { name: "Börja" }));
    await user.click(await screen.findByRole("button", { name: "Visa ledtråd" }));
    expect(await screen.findByRole("complementary", { name: "Ledtråd" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Sätt dig med Samira/ }));
    await user.click(await screen.findByRole("button", { name: "Gör om förra valet" }));
    expect(await screen.findByRole("heading", { name: "Rapporten till Hallbergs" })).toBeInTheDocument();
  });

  it("ett minne öppnas från återblicken och visar scenen före valet; tillbaka i webbläsaren fungerar", async () => {
    const user = userEvent.setup();
    render(<App backend={localBackend()} />);
    await user.click(await screen.findByRole("button", { name: "Börja" }));
    await user.click(await screen.findByRole("button", { name: /Be Erik ta upp Samiras fynd/ }));
    await user.click(screen.getByRole("link", { name: "Resan" }));
    await user.click(await screen.findByRole("link", { name: "Återblick" }));
    await user.click(await screen.findByRole("button", { name: "Öppna minnet" }));
    expect(await screen.findByRole("heading", { name: "Rapporten till Hallbergs" })).toBeInTheDocument();
    expect(screen.getByText("Det här valde du")).toBeInTheDocument();
    expect(screen.getByText("Scenen före valet")).toBeInTheDocument();
    expect(location.hash).toMatch(/^#minne-\d+$/);
    history.back();
    expect(await screen.findByRole("heading", { name: "Återblick" })).toBeInTheDocument();
  });

  it("tangentbord: hopplänken fokuserar innehållet utan att byta vy, och vybyte flyttar fokus till rubriken", async () => {
    const user = userEvent.setup();
    render(<App backend={localBackend()} />);
    await user.click(await screen.findByRole("button", { name: "Börja" }));
    await screen.findByRole("button", { name: /Be Erik ta upp Samiras fynd/ });
    await user.click(screen.getByRole("link", { name: "Ex libris, din profil" }));
    expect(await screen.findByRole("heading", { name: "Din profil" })).toHaveFocus();
    // En tom profil leder till spelet, inte till ett prov.
    expect(screen.getByRole("button", { name: /Börja kapitlet|Fortsätt spela/ })).toBeInTheDocument();
    await user.click(screen.getByText("Hoppa till innehållet"));
    expect(document.getElementById("main")).toHaveFocus();
    expect(location.hash).toBe("#profil");
    history.back();
    expect(await screen.findByRole("heading", { name: "Rapporten till Hallbergs" })).toHaveFocus();
  });

  it("en ny omgång från en länk till profilen landar i första scenen", async () => {
    history.replaceState(null, "", "/#profil");
    const user = userEvent.setup();
    render(<App backend={localBackend()} />);
    // Ex libris går att öppna innan man börjat, för att kunna logga in.
    await user.click(await screen.findByRole("link", { name: "Börja läsa" }));
    await user.click(await screen.findByRole("button", { name: "Börja" }));
    expect(await screen.findByRole("button", { name: /Be Erik ta upp Samiras fynd/ })).toBeInTheDocument();
    expect(location.hash).toBe("#spela");
  });
});

describe("fas 3h och 3i", () => {
  it("ledarfrågorna sparas i profilen och kan skrivas om", async () => {
    const user = userEvent.setup();
    render(<App backend={localBackend()} />);
    await user.click(await screen.findByRole("button", { name: "Börja" }));
    await user.click(await screen.findByRole("link", { name: "Ex libris, din profil" }));
    await user.type(screen.getByLabelText(/Vilken ledare vill du vara/), "En som lyssnar först");
    await user.type(screen.getByLabelText(/Vad behöver du utveckla/), "Att säga ifrån i tid");
    await user.click(screen.getByRole("button", { name: "Spara" }));
    expect(await screen.findByText("En som lyssnar först")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Skriv om svaren" }));
    expect(screen.getByLabelText(/Vad behöver du utveckla/)).toHaveValue("Att säga ifrån i tid");
  });

  it("evidensbanken går att söka i och en post har en egen sida", async () => {
    const user = userEvent.setup();
    history.replaceState(null, "", "/#evidens");
    render(<App backend={localBackend()} />);
    expect(await screen.findByRole("heading", { name: "Evidensbanken" })).toBeInTheDocument();
    await user.type(screen.getByRole("searchbox"), "trygghet");
    const lank = screen.getAllByRole("link", { name: /Läs mer om/ })[0]!;
    await user.click(lank);
    expect(await screen.findByRole("heading", { name: "Hur starkt är stödet?" })).toBeInTheDocument();
  });

  it("kursbanken visar fallen per färdighet också före första omgången", async () => {
    history.replaceState(null, "", "/#kurser");
    render(<App backend={localBackend()} />);
    expect(await screen.findByRole("heading", { name: "Kurser och fall" })).toBeInTheDocument();
    expect(screen.getAllByText("Två saker på en gång").length).toBeGreaterThan(0);
  });
});

describe("robusthet", () => {
  const KEY = `ledarskapsspelet:${course.id}`;

  it("en omgång från en tidigare version flyttas och fortsätter, med ett besked", async () => {
    localStorage.setItem(KEY, JSON.stringify({ id: "lokal-1", version: "1999-01-01.1", events: [] }));
    render(<App backend={localBackend()} />);
    expect(await screen.findByText(/Innehållet har uppdaterats sedan du spelade senast/)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(KEY)!).version).toBe(CONTENT_VERSION);
  });

  it("en trasig logg i samma version är ett fel, och Försök igen läser in i stället för att börja om", async () => {
    const trasig = {
      id: "lokal-2",
      version: CONTENT_VERSION,
      events: [{ kind: "choose", seq: 0, choice: "finns-inte" }],
    };
    localStorage.setItem(KEY, JSON.stringify(trasig));
    const user = userEvent.setup();
    render(<App backend={localBackend()} />);
    expect(await screen.findByText(/gick inte att läsa in/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Försök igen" }));
    expect(await screen.findByText(/gick inte att läsa in/)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(KEY)!)).toEqual(trasig);
  });

  it("när webbläsaren inte kan spara syns det", async () => {
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = () => {
      throw new Error("full");
    };
    try {
      const user = userEvent.setup();
      render(<App backend={localBackend()} />);
      await user.click(await screen.findByRole("button", { name: "Börja" }));
      expect(await screen.findByText(/kunde inte sparas i webbläsaren/)).toBeInTheDocument();
    } finally {
      Storage.prototype.setItem = orig;
    }
  });
});

describe("startsida och hemvy", () => {
  it("startsidan berättar vad tjänsten är innan kapitlet börjar", async () => {
    render(<App backend={localBackend()} />);
    expect(
      await screen.findByRole("heading", { name: "Ledarskap börjar med dina val." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Börja" })).toBeInTheDocument();
  });

  it("den som kommer tillbaka utan adress landar i hemvyn", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App backend={localBackend()} />);
    await user.click(await screen.findByRole("button", { name: "Börja" }));
    await user.click(await screen.findByRole("button", { name: /Fråga Samira hur hon vill/ }));
    unmount();
    history.replaceState(null, "", "/");
    render(<App backend={localBackend()} />);
    expect(await screen.findByRole("heading", { name: "Din ledarskapsresa" })).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: /Öppna vid bokmärket/ }));
    expect(await screen.findByRole("heading", { level: 2 })).toBeInTheDocument();
    expect(location.hash).toBe("#spela");
  });
});

describe("känsla och lärande", () => {
  it("en persons sida visar bara det spelaren kunnat se", async () => {
    history.replaceState(null, "", "/#person-samira");
    render(<App backend={localBackend()} />);
    expect(await screen.findByRole("heading", { name: course.characters.samira!.name })).toBeInTheDocument();
    expect(screen.getByText(/vet du inte mer om än en ledare skulle göra/)).toBeInTheDocument();
  });

  it("laboratoriet förklarar när jämförelserna öppnas", async () => {
    history.replaceState(null, "", "/#labb");
    render(<App backend={localBackend()} />);
    expect(await screen.findByRole("heading", { name: "Vad hade ändrat ditt beslut?" })).toBeInTheDocument();
    expect(screen.getByText(/öppnas när du spelat ett av fallen/)).toBeInTheDocument();
  });
});

describe("design G: rummen", () => {
  it("menyn har fyra rum och visar var man är; registret går att söka i", async () => {
    history.replaceState(null, "", "/#register");
    const user = userEvent.setup();
    render(<App backend={localBackend()} />);
    expect(await screen.findByRole("heading", { name: "Registret" })).toBeInTheDocument();
    const meny = screen.getByRole("navigation", { name: "Huvudmeny" });
    expect(
      within(meny)
        .getAllByRole("link")
        .map((a) => a.textContent),
    ).toEqual(["Läs", "Lösblad", "Resan", "Register"]);
    expect(within(meny).getByRole("link", { name: "Register" })).toHaveAttribute("aria-current", "page");
    await user.type(screen.getByRole("searchbox"), "Samira");
    expect(await screen.findByRole("link", { name: /Samira Haddad/ })).toHaveAttribute(
      "href",
      "#person-samira",
    );
  });

  it("lösbladen listar korta pass och färgtemat går att välja i Ex libris", async () => {
    history.replaceState(null, "", "/#losblad");
    const user = userEvent.setup();
    render(<App backend={localBackend()} />);
    expect(await screen.findByRole("heading", { name: "Korta pass, en sida var" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Alla lösblad" })).toBeInTheDocument();
    history.replaceState(null, "", "/");
    await user.click(screen.getByRole("link", { name: "Läs" }));
    await user.click(await screen.findByRole("button", { name: "Börja" }));
    await user.click(await screen.findByRole("link", { name: "Ex libris, din profil" }));
    await user.click(await screen.findByRole("radio", { name: /^Kvällsläsning/ }));
    expect(document.documentElement).toHaveAttribute("data-tema", "kvall");
    await user.click(screen.getByRole("radio", { name: /^Automatiskt/ }));
    expect(document.documentElement).not.toHaveAttribute("data-tema");
  });
});

describe("register, begrepp och evidens", () => {
  it("en tagg i registret filtrerar och kan tas bort", async () => {
    history.replaceState(null, "", "/#register");
    const user = userEvent.setup();
    render(<App backend={localBackend()} />);
    await screen.findByRole("heading", { name: "Registret" });
    await user.click(screen.getAllByRole("button", { name: /^Begrepp/ })[0]!);
    expect(screen.queryByRole("link", { name: /Samira Haddad/ })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Psykologisk trygghet/ })).toHaveAttribute(
      "href",
      "#begrepp-psykologisk-trygghet",
    );
    await user.click(screen.getByRole("button", { name: "Ta bort filtret Begrepp" }));
    expect(screen.getByRole("link", { name: /Samira Haddad/ })).toBeInTheDocument();
  });

  it("ett begrepp har förklaring, exempel och forskning, och en evidenspost har text och referenser", async () => {
    history.replaceState(null, "", "/#begrepp-mandat");
    render(<App backend={localBackend()} />);
    expect(await screen.findByRole("heading", { name: "Mandat" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Exempel ur spelet" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Forskningen bakom" })).toBeInTheDocument();
    history.replaceState(null, "", "/#evidens-22");
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    expect(await screen.findByRole("heading", { name: "Vad det handlar om" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Referenser" })).toBeInTheDocument();
    expect(screen.getByText(/Edmondson, A\. \(1999\)/)).toBeInTheDocument();
  });
});

describe("konto och administration", () => {
  it("Ex libris går att öppna innan man börjat, med kontot överst", async () => {
    history.replaceState(null, "", "/#profil");
    render(<App backend={localBackend()} />);
    expect(await screen.findByRole("heading", { name: "Konto" })).toBeInTheDocument();
    expect(screen.getByText(/lokalt läge/)).toBeInTheDocument();
  });

  it("administrationen kräver molnläget", async () => {
    history.replaceState(null, "", "/#admin");
    render(<App backend={localBackend()} />);
    expect(await screen.findByText(/Administrationen kräver molnläget/)).toBeInTheDocument();
  });
});
