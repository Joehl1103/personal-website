import { render, screen } from "@testing-library/dom";
import jsdom from "jsdom"
import { test, describe, expect } from "vitest";
import Blog from "../../../src/views/Blog.js";
import manifest from "./fixtures/manifest-fixture.json"
import { BLOG_STRING_DATE_REGEX } from "../../../src/constants.js";
console.log(BLOG_STRING_DATE_REGEX)

const { JSDOM } = jsdom
const document = new JSDOM().window

/* @param {string}: a string in the format "MM/DD/YYYY"
 * @returns {string[]}: an array of 3 elements: ["MM", "DD", "YYYY"]
 * */
function parseDate(dateStrg){
  if(!BLOG_STRING_DATE_REGEX.test(dateStrg)){
    throw new Error('Date must be in the format of MM/DD/YYYY');
  }
  const split = dateStrg.split(/\//)
  if(!split.length === 3){
    throw new Error(`Something went wrong with splitting '${dateStrg}' along \`/\``)
  }
  return split
}

describe("blog list", () => {
  test('passsing a manifest arg sets the manifest to the arg',async () => {
    const blog = new Blog(manifest,document);
    expect(blog.manifest.length).toBe(3)
  })
   test.only("list of blogs render by date descending", async () => {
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
