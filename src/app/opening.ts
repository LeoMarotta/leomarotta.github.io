import { Component, inject } from '@angular/core';
import { UI } from './content';
import { PageState } from './state';

@Component({
  selector: 'app-opening',
  template: `
    <div class="band opening"><div class="in">
      <h1>Leonardo Marotta</h1>
      <p class="role">{{ state.t(ui.role) }}</p>
      <figure class="scale">
        <div class="before">{{ state.t(ui.before) }}</div>
        <div class="after"><i></i><span>{{ state.t(ui.after) }}</span></div>
        <figcaption>{{ state.t(ui.scale) }}</figcaption>
      </figure>
    </div></div>
  `,
})
export class Opening {
  protected readonly state = inject(PageState);
  protected readonly ui = UI;
}
