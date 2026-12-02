import { getCollection } from 'astro:content';

const aujourdhui = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };

export async function projetsTries() {
  const tous = await getCollection('projets');
  return tous.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function projetsAVenir() {
  const t = aujourdhui();
  return (await projetsTries()).filter((p) => p.data.date >= t).reverse();
}

export async function projetsPasses() {
  const t = aujourdhui();
  return (await projetsTries()).filter((p) => p.data.date < t);
}
