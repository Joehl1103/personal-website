export default class {
  constructor() {
  }

  setTitle(title, documentArg = undefined) {
    if(!documentArg){
      document.title = title
    } else {
      documentArg.title = title;
    }
    return title;
  }
  async getHtml() {
    return "";
  }
}
