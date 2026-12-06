import { describe, expect, test } from "vitest";
import {
  escapeHtml,
  getRecentPosts,
  parsePostDate,
  renderRecentPosts,
} from "./helpers.js";

describe("parsePostDate", () => {
  test("parses valid MM/DD/YYYY dates accurately", () => {
    const jan31 = parsePostDate("01/31/2026");
    const feb01 = parsePostDate("02/01/2026");

    expect(jan31.getFullYear()).toBe(2026);
    expect(jan31.getMonth()).toBe(0);
    expect(jan31.getDate()).toBe(31);
    expect(feb01 > jan31).toBe(true);
  });

  test("throws on invalid format or nonexistent calendar dates", () => {
    expect(() => parsePostDate("2026-12-01")).toThrow();
    expect(() => parsePostDate("12/1/2026")).toThrow();
    expect(() => parsePostDate("02/31/2026")).toThrow();
    expect(() => parsePostDate(null)).toThrow();
  });
});

describe("getRecentPosts", () => {
  const sampleManifest = [
    { title: "First post", date: "11/17/2026", slug: "01-first" },
    { title: "Fourth post", date: "01/05/2027", slug: "04-fourth" },
    { title: "Second post", date: "11/24/2026", slug: "02-second" },
    { title: "Third post", date: "12/01/2026", slug: "03-third" },
  ];

  test("returns the 3 newest posts sorted newest first by date", () => {
    const recent = getRecentPosts(sampleManifest);

    expect(recent.map((post) => post.slug)).toEqual([
      "04-fourth",
      "03-third",
      "02-second",
    ]);
  });

  test("does not mutate the input manifest", () => {
    const copy = [...sampleManifest];
    getRecentPosts(copy);

    expect(copy.map((post) => post.slug)).toEqual(
      sampleManifest.map((post) => post.slug)
    );
  });

  test("respects a custom limit and handles fewer posts than limit", () => {
    expect(getRecentPosts(sampleManifest, 2).map((p) => p.slug)).toEqual([
      "04-fourth",
      "03-third",
    ]);

    const shortManifest = [sampleManifest[0], sampleManifest[2]];
    expect(getRecentPosts(shortManifest, 3).map((p) => p.slug)).toEqual([
      "02-second",
      "01-first",
    ]);
  });

  test("returns an empty array for empty or invalid inputs", () => {
    expect(getRecentPosts([])).toEqual([]);
    expect(getRecentPosts(null)).toEqual([]);
    expect(getRecentPosts(sampleManifest, 0)).toEqual([]);
    expect(getRecentPosts(sampleManifest, -2)).toEqual([]);
  });

  test("skips malformed entries without throwing", () => {
    const mixed = [
      { title: "Valid old", date: "11/10/2026", slug: "valid-old" },
      { title: "", date: "12/01/2026", slug: "missing-title" },
      { title: "Bad date", date: "not-a-date", slug: "bad-date" },
      null,
      { title: "Valid new", date: "12/02/2026", slug: "valid-new" },
    ];

    expect(getRecentPosts(mixed).map((p) => p.slug)).toEqual([
      "valid-new",
      "valid-old",
    ]);
  });
});

describe("renderRecentPosts", () => {
  test("renders links to /blog/<slug> with escaped title and date", () => {
    const html = renderRecentPosts([
      {
        title: "R&D <Notes> & \"Wins\"",
        date: "12/01/2026",
        slug: "03-2026-12-02-personal-website",
      },
    ]);

    expect(html).toContain('href="/blog/03-2026-12-02-personal-website"');
    expect(html).toContain("R&amp;D &lt;Notes&gt; &amp; &quot;Wins&quot;");
    expect(html).toContain("12/01/2026");
  });

  test("renders an empty state when there are no posts", () => {
    expect(renderRecentPosts([])).toContain("No recent posts yet.");
  });
});

describe("escapeHtml", () => {
  test("escapes special HTML characters", () => {
    expect(escapeHtml(`<a href="x">'&'</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;"
    );
  });
});
