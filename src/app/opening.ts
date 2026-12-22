import { Component, inject } from '@angular/core';
import { JOBS, UI } from './content';
import { PageState } from './state';
import { buildTimeline } from './timeline';

/** Nome, papel e o mapa da carreira: cada barra é um trabalho, na escala do tempo. */
@Component({
  selector: 'app-opening',
  template: `
    <div class="band opening"><div class="in">
      <h1>Leonardo Marotta</h1>
      <p class="role">{{ state.t(ui.role) }}</p>
      <div class="map">
        <div class="years" aria-hidden="true">
          @for (mark of timeline.years; track mark.year) {
            <span [style.left.%]="mark.left">{{ mark.year }}</span>
          }
        </div>
        @for (job of jobs; track job.start) {
          <a [href]="'#' + job.start">
            <span>{{ state.t(job.field) }}</span>
            <span class="track" aria-hidden="true">
              <i [style.left.%]="timeline.bars[$index].left" [style.width.%]="timeline.bars[$index].width"></i>
            </span>
          </a>
        }
      </div>
    </div></div>
  `,
})
export class Opening {
  protected readonly state = inject(PageState);
  protected readonly ui = UI;
  protected readonly jobs = JOBS;
  protected readonly timeline = buildTimeline(JOBS);
}
