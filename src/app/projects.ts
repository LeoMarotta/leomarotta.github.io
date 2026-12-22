import { Component, inject } from '@angular/core';
import { PROJECTS, UI } from './content';
import { PageState } from './state';
import { ToolList } from './tool-list';

@Component({
  selector: 'app-projects',
  imports: [ToolList],
  template: `
    <section class="band" id="projects"><div class="in">
      <h2>{{ state.t(ui.projects) }}</h2>
      @for (project of projects; track $index) {
        <article [class.off]="state.tool() && !state.uses(project.tools)">
          <div>
            <h3>{{ state.t(project.name) }}</h3>
            @if (project.code) {
              <p class="code"><a [href]="project.code">{{ state.t(ui.code) }}</a></p>
            }
          </div>
          <div>
            <p class="big">{{ state.t(project.summary) }}</p>
            <p class="path">
              @for (step of project.steps; track $index) {<span>{{ state.t(step) }}</span>}
            </p>
            <app-tool-list [tools]="project.tools" />
          </div>
        </article>
      }
    </div></section>
  `,
})
export class Projects {
  protected readonly state = inject(PageState);
  protected readonly ui = UI;
  protected readonly projects = PROJECTS;
}
