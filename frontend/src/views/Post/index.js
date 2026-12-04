import { mdToHTML, parseFrontMatter } from "../../content/utils/markdown.js";
import AbstractView from "../AbstractView.js";
import { iconElements } from "../../components/helpers/icons.js";

export default class extends AbstractView {
  constructor(){
    super();
    this.title = "";
  }

  getTitle() {
    return this.title;
  }

  async getHtml(){
    const pathnameMatch = location.pathname.match(/^\/[^/]+\/(.+)$/);
    if(pathnameMatch[1]){
      this.slug = pathnameMatch[1];
      //TODO: refactor url creation dynamically
      const raw = await import(`../../content/blog/posts/${this.slug}.md?raw`)
      const { meta, body } = parseFrontMatter(raw.default)
      const html = mdToHTML(body)
      return `
        <div class="post-header">
          <a class="post-back-arrow" href="/blog" >${iconElements.left_arrow}</a>
          <h1 class="post-title">${meta.title}</h1>
          <h3 class="post-date"><i>${meta.date}</i></h3>
        </div>
        <div class="post-content">${html}</div>
        <hr>
        <p class="view-on">
          <i>View on <a href="${meta.substack_link}">Substack</a>, <a href="${meta.linkedin_link}">Linkedin</a>, <a href="${meta.x_link}">X</a></i>
        </p>
      `
    }
    return `
      <p>Unable to parse the pathname into a slug.</p>
    `
  }
}
