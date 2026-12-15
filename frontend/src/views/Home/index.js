import { fillTemplateVariables } from "../../helpers.js";
import AbstractView from "../AbstractView.js";
import body from "./index.html?raw";

export default class extends AbstractView {
  constructor(documentArg = undefined) {
    super();
    this.title = this.setTitle("Joseph Loomis", documentArg);
  }

  getTitle() {
    return this.title;
  }

  getHtml() {
    return fillTemplateVariables(body, {
      headshot: "/assets/hdsht.jpg",
    });
  }
}
