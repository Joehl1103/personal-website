import { iconElements } from "./../helpers/icons.js";
import { fillTemplateVariables } from "../../helpers.js";
import body from "./index.html?raw";

class Socials extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = fillTemplateVariables(body, {
      linkedinIcon: iconElements.fa_linkedin,
      twitterIcon: iconElements.fa_twitter,
      githubIcon: iconElements.fa_github,
      emailIcon: iconElements.email
    });
  }
}

customElements.define("socials-component", Socials);
