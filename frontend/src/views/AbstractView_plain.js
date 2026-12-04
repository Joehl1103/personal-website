import { fillTemplateVariables } from "../helpers.js";
export default class {
  constructor() {
  }

  setTitle(title, documentArg = undefined) {
    if(!documentArg){
      document.title = title
    } else {
      documentArg.title = title;
    }
  }

  setHTMLBody(html,slots){
    return fillTemplateVariables(html,slots);
  }

  async getHtml() {
    return "";
  }
}
