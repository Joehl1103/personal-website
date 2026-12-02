import { render, screen } from "@testing-library/dom";
import jsdom from "jsdom"
import { test, describe, expect } from "vitest";
import Blog from "../../../src/views/Blog.js";
import manifest from "./fixtures/manifest-fixture.json"
import { parseDate } from "../../../src/views/BlogHelpers.js";

const { JSDOM } = jsdom
const document = new JSDOM().window


describe("blog list", () => {
  test('passsing a manifest arg sets the manifest to the arg',async () => {
    const blog = new Blog(manifest,document);
    expect(blog.manifest.length).toBe(3)
  })
   test("list of blogs render by date descending", async () => {
    const blog = new Blog(manifest,document)
    const blogList = blog.manifest 
    for (let i = 0; i < blogList.length - 1; i++){
      const current = blogList[i]
      const next = blogList[i + 1]
      const currentGreaterThanNext = parseDate(current.date) > parseDate(next.date)
      expect(currentGreaterThanNext).toBe(true)
    }
  })
})
