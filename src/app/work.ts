import { Component, computed, inject } from '@angular/core';
import { JOBS, PROJECTS, TOOLS, Text, UI } from './content';
import { PageState } from './state';
import { ToolList } from './tool-list';

@Component({
  selector: 'app-work',
  imports: [ToolList],
  template: `
    <section class="band" id="work"><div class="in">
      <div class="lead">
        <h2>{{ state.t(ui.workTitle) }}</h2>
        <div>
          <p class="pick">{{ state.t(ui.pick) }}</p>
          <div id="tools">
            @for (tool of tools; track tool) {
              <button type="button" [attr.aria-pressed]="tool === state.tool()" (click)="state.toggleTool(tool)">
                <span>{{ state.toolName(tool) }}</span>
              </button>
            }
          </div>
          <p id="count" aria-live="polite">{{ summary() }}</p>
        </div>
      </div>

      @for (job of jobs; track job.start) {
        <article [id]="job.start" [class.off]="state.tool() && !state.uses(job.tools)">
          <div>
            <h3>{{ job.company }}</h3>
            <p>{{ state.t(job.role) }}</p>
            <p class="meta">{{ month(job.start) }} – {{ job.end ? month(job.end) : state.t(ui.now) }}<br />{{ state.t(job.place) }}</p>
            @if (job.about) {
              <p class="about">{{ state.t(job.about) }}</p>
            }
          </div>
          <div>
            <ul>
              @for (task of job.tasks; track $index) {
                <li>{{ state.t(task) }}</li>
              }
            </ul>
            <app-tool-list [tools]="job.tools" />
          </div>
        </article>
      }
    </div></section>
  `,
})
export class Work {
  protected readonly state = inject(PageState);
  protected readonly ui = UI;
  protected readonly jobs = JOBS;
  protected readonly tools = TOOLS;

  protected readonly summary = computed(() => {
    const tool = this.state.tool();
    if (!tool) return '';
    const jobs = JOBS.filter((job) => job.tools.includes(tool)).length;
    const projects = PROJECTS.filter((project) => project.tools.includes(tool)).length;
    const count = (n: number, one: Text, many: Text) => (n ? [`${n} ${this.state.t(n === 1 ? one : many)}`] : []);
    const places = [
      ...count(jobs, { pt: 'trabalho', en: 'job' }, { pt: 'trabalhos', en: 'jobs' }),
      ...count(projects, { pt: 'projeto', en: 'project' }, { pt: 'projetos', en: 'projects' }),
    ];
    return `${this.state.toolName(tool)} ${this.state.t({ pt: 'aparece em', en: 'appears in' })} ${places.join(this.state.t({ pt: ' e ', en: ' and ' }))}.`;
  });

  private readonly format = computed(
    () => new Intl.DateTimeFormat(this.state.lang() === 'pt' ? 'pt-BR' : 'en', { month: 'short', year: 'numeric' }),
  );

  protected month(value: string): string {
    const [year, month] = value.split('-').map(Number);
    return this.format().format(new Date(year, month - 1, 1)).replace(' de ', ' ').replace('.', '');
  }
}
