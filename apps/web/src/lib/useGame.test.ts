// En omgång som startades i en tidigare innehållsversion: den ska flyttas med, och om det inte går just nu ska
// spelaren få ett besked och en väg vidare, aldrig en laddning som inte tar slut och aldrig ”börja om” i onödan.
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";
import { CONTENT_VERSION } from "@ledarskapsspelet/content";
import { BackendError, type Backend, type Session } from "./backend.ts";
import { useGame } from "./useGame.ts";

afterEach(() => vi.useRealTimers());

const gammal: Session = { id: "omgang-1", events: [], version: "2026-01-01.1" };

function backend(migrate: Backend["migrate"]): Backend {
  return {
    kind: "moln",
    resume: vi.fn(async () => gammal),
    start: vi.fn(),
    send: vi.fn(),
    abandon: vi.fn(async () => {}),
    migrate: vi.fn(migrate),
    deleteAll: vi.fn(),
    userId: async () => null,
  };
}

describe("en ny innehållsversion", () => {
  it("omgången flyttas med och spelet fortsätter", async () => {
    const b = backend(async (s) => ({ ...s, version: CONTENT_VERSION }));
    const { result } = renderHook(() => useGame(b));
    await waitFor(() => expect(result.current.status.kind).toBe("playing"));
    expect(result.current.flyttad).toBe(gammal.version);
  });

  it("om spelservern inte har uppdaterats än får spelaren ett besked, och spelet försöker igen av sig självt", async () => {
    let serverKlar = false;
    const b = backend(async (s) => ({ ...s, version: serverKlar ? CONTENT_VERSION : s.version }));
    const { result } = renderHook(() => useGame(b));
    await waitFor(() => expect(result.current.status.kind).toBe("error"));
    expect(result.current.status.kind === "error" && result.current.status.message).toMatch(/finns kvar/);
    serverKlar = true;
    act(() => result.current.reload());
    await waitFor(() => expect(result.current.status.kind).toBe("playing"));
  });

  it("ett tillfälligt fel vid flytten ber inte spelaren börja om", async () => {
    const b = backend(async () => {
      throw new BackendError("INTERNAL", "Något gick fel. Försök igen.");
    });
    const { result } = renderHook(() => useGame(b));
    await waitFor(() => expect(result.current.status.kind).toBe("error"));
    expect(result.current.status.kind).not.toBe("outdated");
  });

  it("bara en omgång som inte går att flytta behöver börja om", async () => {
    const b = backend(async () => {
      throw new BackendError("CONFLICT", "Omgången går inte att flytta.", "VERSION");
    });
    const { result } = renderHook(() => useGame(b));
    await waitFor(() => expect(result.current.status.kind).toBe("outdated"));
  });
});
