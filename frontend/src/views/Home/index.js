import { fillTemplateVariables } from "../../helpers.js";
import AbstractView from "../AbstractView.js";
import body from "./index.html?raw"

export default class extends AbstractView {
  constructor() {
    super();
    this.title = this.setTitle("Home");
  }

  getTitle() {
    return this.title;
  }

 getHtml() {
    const slots = {
      headshot: "/assets/hdsht.jpg"
    }
    return fillTemplateVariables(body,slots);
  }
}
