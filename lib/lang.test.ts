import { afterEach, describe, expect, it, vi } from "vitest";
import { preferredLang, rememberLang } from "./lang";

const key = "m3e:ui";
function useStorage(raw: string | null) {
  const storage = new Map<string, string>();
  if (raw !== null) storage.set(key, raw);
  vi.stubGlobal("localStorage", {
    getItem: (name: string) => storage.get(name) ?? null,
    setItem: (name: string, value: string) => storage.set(name, value),
  });
  vi.stubGlobal("navigator", { language: "en-US" });
  return storage;
}

afterEach(() => vi.unstubAllGlobals());

describe("rememberLang", () => {
  it("preserves the other editor settings when changing the language", () => {
    const storage = useStorage('{"lang":"ja","zoom":1.5,"theme":"dark"}');
    rememberLang("ko");
    expect(JSON.parse(storage.get(key)!)).toEqual({ lang: "ko", zoom: 1.5, theme: "dark" });
    expect(preferredLang()).toBe("ko");
  });

  it.each(["{truncated", "[]", "null"])("replaces unusable saved settings (%s)", (raw) => {
    const storage = useStorage(raw);
    rememberLang("zh");
    expect(JSON.parse(storage.get(key)!)).toEqual({ lang: "zh" });
    expect(preferredLang()).toBe("zh");
  });

  it("keeps working when the browser denies access to storage", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => { throw new Error("storage disabled"); },
      setItem: () => { throw new Error("storage disabled"); },
    });
    vi.stubGlobal("navigator", { language: "ja-JP" });
    expect(() => rememberLang("zh")).not.toThrow();
    expect(preferredLang()).toBe("ja");
  });
});
