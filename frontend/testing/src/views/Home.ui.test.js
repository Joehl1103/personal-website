import jsdom from "jsdom";
import { describe, expect, test } from "vitest";
import Home from "../../../src/views/Home/index.js";

const { JSDOM } = jsdom;

describe("Home view", () => {
  test("renders the name, tagline, pointer, and stack without a recents section", () => {
    const dom = new JSDOM("<!doctype html><html><body></body></html>");
    const home = new Home(dom.window.document);
    const doc = dom.window.document;
    doc.body.innerHTML = home.getHtml();

    expect(doc.querySelector("h1.main-headers")?.textContent).toBe(
      "Joseph Loomis"
    );
    expect(doc.querySelector(".home-tagline")?.textContent).toBe(
      "Software developer building web applications and CRM integrations."
    );
    expect(doc.querySelector(".home-recents")).toBeNull();
    expect(doc.querySelector(".home-recent-link")).toBeNull();
    expect(doc.body.innerHTML).not.toContain("{{recentPosts}}");

    expect(
      doc.querySelector('.home-pointer a[href="/projects"]')
    ).not.toBeNull();
    expect(
      doc.querySelector('.home-pointer a[href="https://github.com/Joehl1103"]')
    ).not.toBeNull();
    expect(doc.querySelectorAll(".home-stack-category")).toHaveLength(6);
    expect(doc.querySelector(".social-home")).not.toBeNull();
  });
});
