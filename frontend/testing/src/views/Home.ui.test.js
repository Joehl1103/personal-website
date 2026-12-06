import jsdom from "jsdom";
import { describe, expect, test } from "vitest";
import Home from "../../../src/views/Home/index.js";
import manifest from "./fixtures/manifest-fixture.json";

const { JSDOM } = jsdom;

describe("Home view", () => {
  test("renders name as main heading, tagline, pointer, stack categories, and newest-first recents from manifest", () => {
    const dom = new JSDOM("<!doctype html><html><body></body></html>");
    const home = new Home(manifest, dom.window.document);

    dom.window.document.body.innerHTML = home.getHtml();

    const h1 = dom.window.document.querySelector("h1.main-headers");
    expect(h1?.textContent).toBe("Joseph Loomis");

    const tagline = dom.window.document.querySelector(".home-tagline");
    expect(tagline?.textContent?.trim().length).toBeGreaterThan(0);

    const links = Array.from(
      dom.window.document.querySelectorAll(".home-recent-link")
    );
    expect(links).toHaveLength(3);
    expect(links.map((el) => el.getAttribute("href"))).toEqual([
      "/blog/2026-12-02-personal-website",
      "/blog/2026-11-24-fso-rd",
      "/blog/swe-art-science",
    ]);
    expect(
      links.map((el) => el.querySelector(".home-recent-date")?.textContent)
    ).toEqual(["12/01/2026", "11/24/2026", "11/17/2026"]);

    const projectsLink = dom.window.document.querySelector(
      '.home-pointer a[href="/projects"]'
    );
    const githubLink = dom.window.document.querySelector(
      '.home-pointer a[href="https://github.com/Joehl1103"]'
    );
    expect(projectsLink).not.toBeNull();
    expect(githubLink).not.toBeNull();

    const stackCategories = dom.window.document.querySelectorAll(
      ".home-stack-category"
    );
    expect(stackCategories.length).toBe(6);
  });

  test("caps recents at 3 items when manifest contains more posts", () => {
    const dom = new JSDOM("<!doctype html><html><body></body></html>");
    const extendedManifest = [
      ...manifest,
      {
        title: "Older archived note",
        date: "10/01/2026",
        slug: "2026-10-01-older",
      },
    ];
    const home = new Home(extendedManifest, dom.window.document);
    dom.window.document.body.innerHTML = home.getHtml();

    const links = dom.window.document.querySelectorAll(".home-recent-link");
    expect(links).toHaveLength(3);
    expect(dom.window.document.body.innerHTML).not.toContain(
      "2026-10-01-older"
    );
  });
});
