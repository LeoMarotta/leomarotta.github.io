import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { JOBS, PROJECTS, TOOLS } from './content';
import { PageState } from './state';

describe('App', () => {
  async function render() {
    const fixture = TestBed.createComponent(App);
    TestBed.inject(PageState).lang.set('pt');
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const click = async (element: HTMLElement) => {
      element.click();
      await fixture.whenStable();
    };
    return { root, click };
  }

  it('troca o idioma da página inteira', async () => {
    const { root, click } = await render();
    expect(root.querySelector('#work h2')?.textContent).toBe('No que já trabalhei');
    await click(root.querySelector<HTMLElement>('#lang')!);
    expect(root.querySelector('#work h2')?.textContent).toBe('What I have worked on');
    expect(document.documentElement.lang).toBe('en');
    expect(root.querySelector('#tools')?.textContent).toContain('Agent orchestration');
  });

  it('marca onde a ferramenta foi usada e desmarca no segundo clique', async () => {
    const { root, click } = await render();
    const python = [...root.querySelectorAll<HTMLElement>('#tools button')].find((b) => b.textContent?.trim() === 'Python')!;
    await click(python);
    expect(root.querySelectorAll('#work article:not(.off)').length).toBe(1);
    expect(root.querySelectorAll('mark').length).toBe(3);
    expect(root.querySelector('#count')?.textContent).toBe('Python aparece em 1 trabalho e 2 projetos.');
    const aws = [...root.querySelectorAll<HTMLElement>('#tools button')].find((b) => b.textContent?.trim() === 'AWS')!;
    await click(aws);
    expect(root.querySelector('#count')?.textContent).toBe('AWS aparece em 1 trabalho.');
    await click(aws);
    expect(root.querySelectorAll('mark, article.off').length).toBe(0);
  });

  it('só oferece ferramentas usadas em algum lugar', () => {
    const used = [...JOBS, ...PROJECTS].flatMap((item) => item.tools);
    expect(TOOLS.filter((tool) => !used.includes(tool))).toEqual([]);
  });
});
