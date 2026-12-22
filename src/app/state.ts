import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { Lang, TOOLS_EN, Text } from './content';

const KEY = 'lang';

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'pt' || saved === 'en') return saved;
  } catch {
    // Armazenamento bloqueado: segue o idioma do navegador
  }
  return navigator.language.startsWith('pt') ? 'pt' : 'en';
}

/** Idioma da página e ferramenta marcada, compartilhados pelas seções. */
@Injectable({ providedIn: 'root' })
export class PageState {
  private readonly document = inject(DOCUMENT);

  readonly lang = signal<Lang>(initialLang());
  readonly tool = signal('');

  constructor() {
    effect(() => (this.document.documentElement.lang = this.lang() === 'pt' ? 'pt-BR' : 'en'));
  }

  t(text: Text): string {
    return text[this.lang()];
  }

  toolName(tool: string): string {
    return this.lang() === 'en' ? (TOOLS_EN[tool] ?? tool) : tool;
  }

  switchLang(): void {
    this.lang.update((lang) => (lang === 'pt' ? 'en' : 'pt'));
    try {
      localStorage.setItem(KEY, this.lang());
    } catch {
      // Sem armazenamento, a escolha vale só para esta visita
    }
  }

  toggleTool(tool: string): void {
    this.tool.update((current) => (current === tool ? '' : tool));
  }

  uses(tools: string[]): boolean {
    return tools.includes(this.tool());
  }
}
