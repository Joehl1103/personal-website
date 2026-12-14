import { fillTemplateVariables } from "../../helpers.js";
import body from "./index.html?raw";

class Dialog extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.alt = this.dataset.alt
    this.src = this.dataset.src
    this.dialogId = this.dataset.dialogId

    this.innerHTML = fillTemplateVariables(body, {
        children: fillTemplateVariables(`<img data-testid="child" class="children" src="{{src}}" alt="{{alt}} width="{{width}}">`,{ src: this.src, width: "200px" }),
      open: fillTemplateVariables(`<img data-testid="dialog" class="open" src="{{src}}" alt="{{alt}}" width="{{width}}">`,{ src: this.src, width: "400px" }),
      dialogId: this.dialogId,
    });
  }
}

customElements.define("dialog-component", Dialog);
