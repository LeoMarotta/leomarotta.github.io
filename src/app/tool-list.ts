import { Component, inject, input } from '@angular/core';
import { PageState } from './state';

@Component({
  selector: 'app-tool-list',
  template: `<p class="used">
    @for (tool of tools(); track tool) {<span>@if (tool === state.tool()) {<mark>{{ state.toolName(tool) }}</mark>} @else {{{ state.toolName(tool) }}}</span>{{ $last ? '' : ', ' }}}
  </p>`,
})
export class ToolList {
  protected readonly state = inject(PageState);
  readonly tools = input.required<string[]>();
}
