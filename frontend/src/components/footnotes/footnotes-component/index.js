import { fillTemplateVariables } from "../../../helpers.js";
import body from "./index.html?raw";

class Footnotes extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    if (this.hasRendered) return;
    this.hasRendered = true;
    this.render();
  }

  render() {
    const notes = [...this.querySelectorAll("footnote-component")];
    this.innerHTML = fillTemplateVariables(body, {});
    const list = this.querySelector(".footnotes");
    notes.forEach((note) => list.append(note));
  }
}

customElements.define("footnotes-component", Footnotes);
