import { describe, expect, it } from "vitest";
import { parseEuros } from "./money";
import { formatCents } from "./money";

describe("parseEuros", () => {
  it("reads a comma or a dot as the decimal separator", () => {
    expect(parseEuros("12,50")).toBe(1250);
    expect(parseEuros("12.5")).toBe(1250);
  });

  it("reads whole euros", () => {
    expect(parseEuros("100")).toBe(10000);
  });

  it("refuses what is not an amount", () => {
    expect(parseEuros("")).toBeNull();
    expect(parseEuros("douze")).toBeNull();
    expect(parseEuros("-5")).toBeNull();
    expect(parseEuros("1,234")).toBeNull();
  });
});

describe("formatCents", () => {
  it("shows cents as euros", () => {
    expect(formatCents(1250).replace(/\s/g, " ")).toBe("12,50 €");
  });

  it("shows whole euros with two decimals", () => {
    expect(formatCents(10000).replace(/\s/g, " ")).toBe("100,00 €");
  });
});

describe("parseEuros rounding", () => {
  it("rounds the typed amount to the nearest cent", () => {
    expect(parseEuros("13,7")).toBe(1370);
    expect(parseEuros("12,05")).toBe(1205);
    expect(parseEuros("0,29")).toBe(29);
  });

  it("parses an amount given with two decimals exactly", () => {
    expect(parseEuros("12,99")).toBe(1299);
    expect(parseEuros("1,15")).toBe(115);
  });
});
