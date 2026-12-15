import { iconElements } from "../../components/helpers/icons.js";
import AbstractView from "../AbstractView.js";
import data from "./data.json" with { type: 'json' };

export default class extends AbstractView {
  constructor(documentArg = undefined) {
    super();
    this.title = this.setTitle("Projects | Joseph Loomis", documentArg);
  }

  getTitle() {
    return this.title;
  }

  async getHtml() {

    const projectComponents = (projects) => projects.map((project) => `
            <project-component
              data-title="${project.title}"
              data-description="${project.description}"
              data-stack="${project.stack}"
              data-codeurl="${project.codeUrl}"
              data-demourl="${project.demoUrl}"
            ></project-component>`).join("");

    return `
      <h1 class="main-headers" data-testid="main-header">Projects</h1>
      <div class="projects-main">
        <div class="projects-intro">
          <p>
            You can find my full list of projects on my
            <a href="https://github.com/Joehl1103">GitHub account</a>.
          </p>
        </div>
        <div>
            <h3 class="project-headers">
              <span>Full Stack Open Projects</span>
              <a href="https://fullstackopen.com/en/">${iconElements.arrow_link}</a>
            </h3>
          <ul>
            ${projectComponents(data.fullStackOpenProjects)}
          </ul>
          <h3 class="project-headers">Personal Projects</h3>
          <ul>
            ${projectComponents(data.personalProjects)}
          </ul>
        </div>
      </div>
  `;
  }
}
