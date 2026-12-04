import {test,expect} from "vitest";
import { matchPathToView } from "./routerHelpers.js";
import Home from "./views/Home/index.js";
import Post from "./views/Home/index.js";
import _404 from "./views/404/index.js";

test("valid route matches route",() => {
  const match = matchPathToView("/",[{path: "/",view: Home }])
  expect(match.path).toBe("/");
})

test("invalid route returns 404", () => {
  const match = matchPathToView("/nope",[
    { path:"/",view: Home },
    { path: "/404", view: _404 }
  ])
  expect(match.path).toBe("/404")
})

test('blog path with slug should return post', () => {
  const match = matchPathToView("/blog/hello-world",[{path: "/blog/:slug", view: Post }])
  expect(match.view).toBe(Post)
})
