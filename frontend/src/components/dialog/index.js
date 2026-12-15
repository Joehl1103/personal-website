import { fillTemplateVariables } from "../../helpers.js";
import body from "./index.html?raw";
import { iconElements } from "../helpers/icons.js";

class Dialog extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
    const dialog = this.querySelector("dialog");
    dialog.querySelector(".close-dialog-button").addEventListener("click", () => {
      dialog.close();
    })
    dialog.addEventListener("click", (event) => {
      if(event.target === dialog){
        dialog.close();
      }
    })
  }

  render() {
    this.alt = this.dataset.alt
    this.src = this.dataset.src
    this.dialogid = this.dataset.dialogid
    this.innerHTML = fillTemplateVariables(body, {
      open: fillTemplateVariables(
        `<img data-testid="dialog" class="open post-image" src="{{src}}" alt="{{alt}}" width="{{width}}">`,
        { src: this.src, width: "600" }),
      children: fillTemplateVariables(
        `<img data-testid="child" class="children" src="{{src}}" alt="{{alt}}" width="{{width}}">`,
        { src: this.src, width: "1000" }),
      dialogid: this.dialogid,
      closeIcon: iconElements.cross
    });
  }
}

customElements.define("dialog-component", Dialog);
