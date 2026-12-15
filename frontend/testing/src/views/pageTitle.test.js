import { describe, expect, test } from "vitest";
import Home from "../../../src/views/Home/index.js";
import Projects from "../../../src/views/Projects/index.js";
import Blog from "../../../src/views/Blog/index.js";
import NotFound from "../../../src/views/404/index.js";

function documentStub() {
  return { title: "About" };
}

describe("page titles", () => {
  test("home uses the site name", () => {
    const document = documentStub();
    new Home(document);
    expect(document.title).toBe("Joseph Loomis");
  });

  test("projects names the projects page", () => {
    const document = documentStub();
    new Projects(document);
    expect(document.title).toBe("Projects | Joseph Loomis");
  });

  test("blog names the blog", () => {
    const document = documentStub();
    new Blog(undefined, document);
    expect(document.title).toBe("Blog | Joseph Loomis");
  });

  test("missing page names the 404", () => {
    const document = documentStub();
    new NotFound(document);
    expect(document.title).toBe("404 - Page Not Found | Joseph Loomis");
  });
});
