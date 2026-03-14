import { describe, expect, it } from "vitest";

import { translate } from "@/lib/i18n";

describe("i18n", () => {
  it("returns translated strings for each locale", () => {
    expect(translate("en", "navHotels")).toBe("Hotels");
    expect(translate("de", "navApply")).toContain("Bewerbung");
    expect(translate("fr", "theme")).toBe("Thème");
  });
});
