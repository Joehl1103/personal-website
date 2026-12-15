import { mdToHTML, parseFrontMatter } from "../../content/utils/markdown.js";
import AbstractView from "../AbstractView.js";
import { iconElements } from "../../components/helpers/icons.js";
import body from "./index.html?raw"
import error from "./error.html?raw"
import { fillTemplateVariables } from "../../helpers.js";

console.log('body',body)

export default class extends AbstractView {
  constructor(){
    super();
    this.title = "";
    this.body = body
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
      this.title = this.setTitle(`${meta.title} | Joseph Loomis`);
      console.log('body',body)
      const html = mdToHTML(body)
      return fillTemplateVariables(this.body,{
        iconElement: iconElements.left_arrow,
        body: html,
        title: meta.title,
        date: meta.date,
        ssLink: meta.substack_link,
        llLink: meta.linkedin_link,
        xLink: meta.x_link
      })
    }
    return error
  }
}
