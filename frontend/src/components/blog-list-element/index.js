import { fillTemplateVariables } from "../../helpers.js";
import body from "./index.html?raw";

class BlogListElement extends HTMLElement {

  constructor(){
    super();
  }

  connectedCallback(){
    this.render();
    this.addEventListener('click',this)
  }

  render(){
    this.id = this.dataset.id;
    this.slug = this.dataset.slug;
    this.title = this.dataset.title;
    this.date = this.dataset.date;
    this.innerHTML = fillTemplateVariables(body, {
      id: this.id,
      slug: this.slug,
      title: this.title,
      date: this.date,
    });
  }
}

customElements.define("blog-list-element",BlogListElement);
