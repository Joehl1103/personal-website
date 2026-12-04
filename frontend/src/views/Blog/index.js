import AbstractView from "../AbstractView_plain.js";
import { iconElements } from "../../components/helpers/icons.js";
import { SUBSTACK } from "../../constants.js";
import manifestStd from "../../content/manifest.json" with { type: 'json'};
import { parseDate } from "./helpers.js";

export default class extends AbstractView {
  constructor(manifestArg = undefined, documentArg = undefined) {
    super();
    this.title = this.setTitle("Projects",documentArg);
    if(!manifestArg){
      this.manifest = this.#sortManifestByDateDESC(manifestStd);
    } else {
      this.manifest = this.#sortManifestByDateDESC(manifestArg);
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

  async getHtml() {
    
    return `
      <div class="blog-top">
        <h1 class="main-headers">Blog</h1>
        <p class="header-paragraph">Below you will find my published writings and reflections. I strive to be as open and transparent on my thinking as humanly possible while maintaining professional integrity. I welcome feedback and thoughts. Comments on postings will be coming soon!</p>
        <p>If you want to get in touch, feel free to reach out by <a href="mailto:jkhloomis@icloud.com">email</a>, or any of the socials linked in the footer!</p>
      </div>
      <hr class="blog-divider">
      <div class="blog-links">
        ${this.manifest.map((m,i) => `<blog-list-element
          data-id="${i}"
          data-title="${m.title}"
          data-slug="${m.slug}"
          data-date="${m.date}"
          ></blog-list-element>`).join("")}
      </div>
      <div class="blog-substack">
      <p class="blog-list-substack" >
        <span><i>Substack</i></span>
        <a href="${SUBSTACK}">
          ${iconElements.fa_substack}
        </a>
      </p>
      </div>
  `;
  }
}
 
