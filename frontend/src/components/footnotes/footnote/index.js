import { fillTemplateVariables } from "../../../helpers.js";
import body from "./index.html?raw";

class Footnote extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    if (this.hasRendered) return;
    this.hasRendered = true;
    this.render();
  }

  render() {
    const id = this.dataset.id;
    const text = this.innerHTML.trim();
    this.innerHTML = fillTemplateVariables(body, { id, text });
  }
}

customElements.define("footnote-component", Footnote);
