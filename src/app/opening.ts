import { Component, inject } from '@angular/core';
import { UI } from './content';
import { PageState } from './state';

@Component({
  selector: 'app-opening',
  template: `
    <div class="band opening"><div class="in">
      <h1>Leonardo Marotta</h1>
      <p class="statement">{{ state.t(ui.statement) }}</p>
      <p class="background">{{ state.t(ui.background) }}</p>
    </div></div>
  `,
})
export class Opening {
  protected readonly state = inject(PageState);
  protected readonly ui = UI;
}
