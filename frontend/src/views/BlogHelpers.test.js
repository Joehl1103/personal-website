import { parseDate } from "./BlogHelpers.js";
import { test, expect, describe } from "vitest";

describe('parseDate', () => {
  test("parse date returns a JS date object from MM/DD/YYYY string", () => {
    const strgDateArray = ["11/01/2026","01/01/1990","12/25/1345"]
    strgDateArray.forEach(strg => {
      const date = parseDate(strg)
      const isDate = date instanceof Date && !Number.isNaN(date.getTime());
      expect(isDate).toBe(true)
    })
  })
})

