import { describe, expect, it } from "vitest";
import { brand } from "../lib/brand";

describe("brand tokens", () => {
  it("uses the specified colors", () => {
    expect(brand).toEqual({
      lime: "#A3E635",
      dolphin: "#0EA5E9",
      amethyst: "#A855F7",
      ink: "#181326",
      paper: "#FBFAFE",
    });
  });
});
