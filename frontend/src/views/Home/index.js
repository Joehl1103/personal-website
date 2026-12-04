import AbstractView from "../AbstractView.js";
import html from "./index.html?raw"

export default class extends AbstractView {
  constructor() {
    super(html,{
      headshot: "/assets/hdsht.jpg"
    });
    this.title = this.setTitle("Home");
  }

  getTitle() {
    return this.title;
  }

 getHtml() {
    return this.body;
  }
}
