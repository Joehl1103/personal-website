import AbstractView from "./../AbstractView.js";
import body from "./index.html?raw";
export default class extends AbstractView {
  constructor(documentArg = undefined){
    super();
    this.title = this.setTitle("404 - Page Not Found | Joseph Loomis", documentArg);
  }

  getTitle(){
    return this.title;
  }

  async getHtml(){
    return body 
  }
}
