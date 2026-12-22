import { Component, inject } from '@angular/core';
import { FACTS, UI } from './content';
import { Opening } from './opening';
import { Projects } from './projects';
import { PageState } from './state';
import { Work } from './work';

@Component({
  selector: 'app-root',
  imports: [Opening, Work, Projects],
  template: `
    <header class="band"><div class="in">
      <a class="sec" href="#work">{{ state.t(ui.work) }}</a>
      <a class="sec" href="#projects">{{ state.t(ui.projects) }}</a>
      <a class="sec" href="#contact">{{ state.t(ui.contact) }}</a>
      <button id="lang" type="button" [lang]="state.lang() === 'pt' ? 'en' : 'pt-BR'" (click)="state.switchLang()">
        {{ state.t(ui.otherLang) }}
      </button>
    </div></header>

    <main>
      <app-opening />
      <app-work />
      <app-projects />
      <section class="band"><div class="in facts">
        @for (fact of facts; track $index) {
          <div>
            <h3>{{ state.t(fact.title) }}</h3>
            <p>{{ state.t(fact.text) }}</p>
          </div>
        }
      </div></section>
    </main>

    <footer id="contact"><div class="band"><div class="in">
      <a class="mail" href="mailto:leogmarotta@gmail.com">leogmarotta@gmail.com</a>
      <p>
        <a href="https://linkedin.com/in/leonardo-marotta">LinkedIn</a>
        <a href="https://github.com/LeoMarotta">GitHub</a>
      </p>
    </div></div></footer>
  `,
})
export class App {
  protected readonly state = inject(PageState);
  protected readonly ui = UI;
  protected readonly facts = FACTS;
}
