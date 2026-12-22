import { Job } from './content';

/** Número de meses desde o ano zero, para "AAAA-MM". */
export function monthIndex(month: string): number {
  const [year, value] = month.split('-').map(Number);
  return year * 12 + value - 1;
}

/** Posições, em porcentagem, dos trabalhos e dos anos na mesma escala. */
export function buildTimeline(jobs: Job[], today = new Date()) {
  const start = Math.min(...jobs.map((job) => monthIndex(job.start)));
  const end = today.getFullYear() * 12 + today.getMonth() + 1;
  const percent = (index: number) => ((index - start) / (end - start)) * 100;

  const bars = jobs.map((job) => {
    const left = percent(monthIndex(job.start));
    return { left, width: percent(job.end ? monthIndex(job.end) : end) - left };
  });

  const years: { year: number; left: number }[] = [];
  // Um ano que começou há menos de dois meses não teria espaço para o rótulo
  for (let year = Math.ceil(start / 12); year * 12 < end - 2; year++) {
    years.push({ year, left: percent(year * 12) });
  }
  return { bars, years };
}
