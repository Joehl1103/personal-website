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
    this.dialogid = this.dataset.dialogid
    console.log('dialogid',this.dialogid)
console.log(fillTemplateVariables(body, {
      children: fillTemplateVariables(
        `<img data-testid="child" class="children" src="{{src}}" alt="{{alt}}" width="{{width}}">`,
        { src: this.src, width: "1000px" }),
      open: fillTemplateVariables(
        `<img data-testid="dialog" class="open post-image" src="{{src}}" alt="{{alt}}" width="{{width}}">`,
        { src: this.src, width: "600px" }),
      dialogid: this.dialogid,
    }))
    this.innerHTML = fillTemplateVariables(body, {
      children: fillTemplateVariables(
        `<img data-testid="child" class="children" src="{{src}}" alt="{{alt}}" width="{{width}}">`,
        { src: this.src, width: "1000px" }),
      open: fillTemplateVariables(
        `<img data-testid="dialog" class="open post-image" src="{{src}}" alt="{{alt}}" width="{{width}}">`,
        { src: this.src, width: "600px" }),
      dialogid: this.dialogid,
    });
  }
}

customElements.define("dialog-component", Dialog);
