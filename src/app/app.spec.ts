import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { JOBS, PROJECTS, TOOLS } from './content';
import { PageState } from './state';
import { buildTimeline } from './timeline';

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

  it('liga cada barra da abertura ao trabalho correspondente', async () => {
    const { root } = await render();
    const links = [...root.querySelectorAll('.map a')];
    expect(links.length).toBe(JOBS.length);
    for (const [i, link] of links.entries()) {
      const article = root.querySelector(`[id="${link.getAttribute('href')!.slice(1)}"]`);
      expect(article?.querySelector('h3')?.textContent).toBe(JOBS[i].company);
    }
  });

  it('só oferece ferramentas usadas em algum lugar', () => {
    const used = [...JOBS, ...PROJECTS].flatMap((item) => item.tools);
    expect(TOOLS.filter((tool) => !used.includes(tool))).toEqual([]);
  });

  it('mantém as barras dentro da escala', () => {
    const { bars, years } = buildTimeline(JOBS, new Date(2026, 11, 22));
    expect(years.map((mark) => mark.year)).toEqual([2024, 2025, 2026]);
    expect(bars.every((bar) => bar.left >= 0 && bar.width > 0 && bar.left + bar.width <= 100.001)).toBe(true);
    expect(bars[0].left + bars[0].width).toBeCloseTo(100);
  });
});
