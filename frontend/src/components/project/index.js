import {iconElements} from "./../helpers/icons.js";
import { fillTemplateVariables } from "../../helpers.js";
import body from "./index.html?raw";

class Project extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
  }

  setLiveDemo(demoUrl) {
      const comingSoon = demoUrl === "coming soon";
      const noDemo = demoUrl === "false";
      if (/^https/.test(demoUrl)) {
        return `| <a href="${demoUrl}">Live Demo</a>`;
      } else if (comingSoon) {
        return `| live demo coming soon`;
      } else if (noDemo) {
        return "";
      }
    }

  render() {
    this.title = this.dataset.title;
    this.description = this.dataset.description;
    this.stack = this.dataset.stack;
    this.codeUrl = this.dataset.codeurl;
    this.demoUrl = this.dataset.demourl;
    let liveDemo = this.setLiveDemo(this.demoUrl);
    this.innerHTML = fillTemplateVariables(body, {
      title: this.title,
      description: this.description,
      stackIcon: iconElements.stack,
      stack: this.stack,
      codeIcon: iconElements.code,
      codeUrl: this.codeUrl,
      liveDemo,
    });
  }

}

customElements.define("project-component", Project);
