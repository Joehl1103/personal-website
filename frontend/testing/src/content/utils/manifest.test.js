import { test, expect } from "vitest";
import { generateManifest,generateFilePaths } from "../../../../src/content/utils/manifest.js";
import path from "node:path";


const correctFixturePath = path.join(import.meta.dirname,"fixtures/correct/");
const incorrectFixturePath = path.join(import.meta.dirname,"fixtures/incorrect/");
test('generates file paths for all files in directory', async () => {
  const paths = await generateFilePaths(incorrectFixturePath)
  for (const p of paths){
    expect(p).toMatch(/([\w]+)-?([\w]+)?.md/)
  }
})

test("non-matching slug and file-name throws error", async () => {
  await expect(() => generateManifest(incorrectFixturePath)).rejects.toThrow("File name \"hello-world-2.md\" must match manifest slug name \"hello-world\"");
})

test('generate manifest from .md files on disk', async () => {
  const manifest = await generateManifest(correctFixturePath);
  expect(manifest.length).toBe(1);
  expect(manifest[0]).toStrictEqual({
    title: expect.any(String),
    date: expect.stringMatching(/^[\d]{2}\/[\d]{2}\/[\d]{4}$/),
    slug: expect.stringMatching(/[\w]+-?([\w-]+)?/),
    x_link: expect.stringMatching(/https?:\/\/[^\s<>"']+/),
    substack_link: expect.stringMatching(/https?:\/\/[^\s<>"']+/),
    linkedin_link: expect.stringMatching(/https?:\/\/[^\s<>"']+/)
  })
})


