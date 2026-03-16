import { describe, it, expect } from "vitest";
import { secondsToMMSS } from "./helpers";

describe("secondsToMMSS", () => {
  it("returns 00m 00s for zero", () => {
    expect(secondsToMMSS(0)).toBe("00m 00s");
  });

  it("formats sub-minute values", () => {
    expect(secondsToMMSS(45)).toBe("00m 45s");
  });

  it("formats exactly one minute", () => {
    expect(secondsToMMSS(60)).toBe("01m 00s");
  });

  it("pads single-digit seconds with leading zero", () => {
    expect(secondsToMMSS(65)).toBe("01m 05s");
  });

  it("formats large values beyond 60 minutes", () => {
    expect(secondsToMMSS(3661)).toBe("61m 01s");
  });
});
