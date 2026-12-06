import AbstractView from "../AbstractView.js";
import { iconElements } from "../../components/helpers/icons.js";
import { SUBSTACK } from "../../constants.js";
import manifestStd from "../../content/manifest.json" with { type: 'json'};
import { parseDate } from "./helpers.js";
import body from "./index.html?raw";
import { fillTemplateVariables } from "../../helpers.js";

console.log()
export default class extends AbstractView {
  constructor(manifestArg = undefined, documentArg = undefined) {
    super(body,{

    });
    this.title = this.setTitle("Projects",documentArg);
    if(!manifestArg){
      this.manifest = this.#sortManifestByDateDESC(manifestStd);
    } else {
      this.manifest = this.#sortManifestByDateDESC(manifestArg);
    }
    this.slots = {
      blogListElements: this.#createBlogListElements(this.manifest),
      substackLink: SUBSTACK,
      iconElement: iconElements.fa_substack
    }
  }

  getTitle() {
    return this.title;
  }

  /* @param {array}: unsorted
   * @returns {array}: sorted
   * */
  #sortManifestByDateDESC(manifestUnsorted){
    return manifestUnsorted.sort((a,b) => {
      return parseDate(b.date) - parseDate(a.date)
    })
  }

  #createBlogListElements(manifest){
      return manifest.map((m,i) =>
      `<blog-list-element
         data-id="${i}"
         data-title="${m.title}"
         data-slug="${m.slug}"
         data-date="${m.date}"
         ></blog-list-element>`).join("")
  }

  async getHtml() {
    console.log(this.slots)
    return fillTemplateVariables(body,this.slots)
  }
}
 
