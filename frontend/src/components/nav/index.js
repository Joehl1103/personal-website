import { iconElements } from "./../helpers/icons.js";
import { fillTemplateVariables } from "../../helpers.js";
import body from "./index.html?raw";

class Nav extends HTMLElement {
  
  constructor() {
    super();
    this.modeNext = 'dark';
    this.lightModeIcon = iconElements.light_mode;
    this.darkModeIcon = iconElements.dark_mode; 

  }

  connectedCallback() {
    this.render();
    this.querySelector(".mode-toggle").addEventListener("click", this.toggleMode)
  }

  get toggleIcon(){
    return this.modeNext === 'light' ? this.lightModeIcon : this.darkModeIcon;
  }

  toggleMode = () => {
    document.documentElement.dataset.theme = this.modeNext;
    localStorage.setItem("theme",this.modeNext);
    this.modeNext = this.modeNext === 'light' ? 'dark' : 'light';
    this.querySelector(".mode-toggle").innerHTML = this.toggleIcon;
  }

  render() {
    const toggleIcon = this.modeNext === 'light' ? this.lightModeIcon : this.darkModeIcon;
    this.innerHTML = fillTemplateVariables(body, { toggleIcon });
  }
}

customElements.define("nav-component", Nav);
