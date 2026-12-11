import { fillTemplateVariables } from "../../helpers.js";
import { iconElements } from "../helpers/icons.js";
import body from "./index.html?raw";

class GithubLink extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    if (this.hasRendered) return;
    this.hasRendered = true;
    this.render();
  }

  render() {
    const href = this.dataset.href;
    const label = this.innerHTML.trim();
    this.innerHTML = fillTemplateVariables(body, {
      href,
      label,
      icon: iconElements.fa_github,
    });
  }
}

customElements.define("github-link", GithubLink);
