import AbstractView from "./../AbstractView.js";
import body from "./index.html?raw";
export default class extends AbstractView {
  constructor(){
    super();
    this.title = this.setTitle("404");
  }

  getTitle(){
    return this.title;
  }

  async getHtml(){
    return body 
  }
}
