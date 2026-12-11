import { fillTemplateVariables } from "../../../helpers.js";
import body from "./index.html?raw";

class FootnoteRef extends HTMLElement {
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
    this.innerHTML = fillTemplateVariables(body, { id });
  }
}

customElements.define("footnote-ref", FootnoteRef);
