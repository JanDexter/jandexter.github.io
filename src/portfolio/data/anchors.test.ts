import { describe, expect, it } from "vitest";
import { portfolioAnchors, resolveAnchorId } from "./anchors";
import { articles } from "./articles";
import {
  BUILDER_CENTER_ANCHOR_ID,
  BUILDER_CENTER_INVITE_URL,
} from "./builder-center-promo";

describe("portfolio anchors and Builder Center promo", () => {
  it("preserves the exact AWS Builder Center invite URL", () => {
    expect(BUILDER_CENTER_INVITE_URL).toBe(
      "https://builder.aws.com?inviteId=096012c0-f321-4b52-b8ea-8192585a2fba"
    );
  });

  it("resolves canonical section and promo IDs", () => {
    expect(resolveAnchorId("#articles")).toBe("articles");
    expect(resolveAnchorId("articles")).toBe("articles");
    expect(resolveAnchorId(`#${BUILDER_CENTER_ANCHOR_ID}`)).toBe(
      "free-skill-builder-premium"
    );
    expect(resolveAnchorId("#certifications")).toBe("certifications");
  });

  it("resolves common URL hash aliases such as #article and #skill-builder-premium", () => {
    expect(resolveAnchorId("#article")).toBe("articles");
    expect(resolveAnchorId("article")).toBe("articles");
    expect(resolveAnchorId("#skill-builder-premium")).toBe(
      "free-skill-builder-premium"
    );
    expect(resolveAnchorId("#aws-builder-center")).toBe(
      "free-skill-builder-premium"
    );
    expect(resolveAnchorId("#aws-student-rewards")).toBe(
      "free-skill-builder-premium"
    );
    expect(resolveAnchorId("#talks")).toBe("insights");
    expect(resolveAnchorId("#certs")).toBe("certifications");
    expect(resolveAnchorId("#home")).toBe("hero");
  });

  it("handles leading #, mixed case, and URL encoding", () => {
    expect(resolveAnchorId("%23ARTICLE")).toBe("articles");
    expect(resolveAnchorId("#Free%20Skill%20Builder%20Premium")).toBe(
      "free-skill-builder-premium"
    );
    expect(resolveAnchorId("")).toBeNull();
    expect(resolveAnchorId("#")).toBeNull();
  });

  it("assigns unique anchor IDs to all articles and registers them", () => {
    const ids = articles.map((a) => a.id);
    expect(new Set(ids).size).toBe(articles.length);
    for (const id of ids) {
      expect(id.length).toBeGreaterThan(0);
      expect(portfolioAnchors.some((a) => a.id === id && a.group === "Articles")).toBe(true);
    }
  });
});
