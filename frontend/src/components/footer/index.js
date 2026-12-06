import { fillTemplateVariables } from "../../helpers.js";
import body from "./index.html?raw";

class Footer extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = fillTemplateVariables(body, {});
  }
}

customElements.define("footer-component", Footer);
