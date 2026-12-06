import { fillTemplateVariables } from "../../helpers.js";
import AbstractView from "../AbstractView.js";
import manifestStd from "../../content/manifest.json" with { type: "json" };
import { getRecentPosts, renderRecentPosts } from "./helpers.js";
import body from "./index.html?raw";

export default class extends AbstractView {
  constructor(manifestArg = undefined, documentArg = undefined) {
    super();
    this.title = this.setTitle("Home", documentArg);
    this.recentPosts = getRecentPosts(manifestArg ?? manifestStd, 3);
  }

  getTitle() {
    return this.title;
  }

  getHtml() {
    const slots = {
      headshot: "/assets/hdsht.jpg",
      recentPosts: renderRecentPosts(this.recentPosts),
    };
    return fillTemplateVariables(body, slots);
  }
}
