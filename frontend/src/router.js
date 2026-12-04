import Home from "./views/Home/index.js";
import Projects from "./views/Projects/index.js";
import Blog from "./views/Blog/index.js";
import Post from "./views/Post/index.js";
import { matchPathToView } from "./routerHelpers.js";
import _404 from "./views/404/index.js";

async function router() {
  const routes = [
    { path: "/", view: Home },
    { path: "/projects", view: Projects },
    { path: "/blog", view: Blog },
    { path: "/blog/:slug", view: Post },
    { path: "/404", view: _404}
  ];

  for (const route of routes){
    const paramNames = [];
    const regex = new RegExp("^" + route.path.replace(/:(\w+)/g, (_,name) => {
      paramNames.push(name);
      return "([^/]+)";
    }) + "$")
    const match = location.pathname.match(regex)
    if(match){
      const params = {};
      paramNames.forEach((name,i) => {
        params[name] = match[i + 1]
      })
    }
  }

  const match = matchPathToView(location.pathname,routes);
  const { path } = match;
  const route = routes.find(r => r.path === path)
  const view = new route.view();
  const html = await view.getHtml();
  const content = document.getElementById("content");
  content.innerHTML = html;
}

async function navigateTo(url) {
  history.pushState(null, null, url);
  router();
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.addEventListener("click", (e) => {
    if (e.target.matches("[data-link]")) {
      e.preventDefault();
      navigateTo(e.target.href);
    }
  });
  router();
});
