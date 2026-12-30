import { getCollection } from 'astro:content';

export const site = {
  title: 'Alex K Gold',
  description:
    'Alex K Gold leads technical solutions at Anaconda and writes about customer engineering, leadership, and data science.',
};

export const links = {
  substack: 'https://alexkgold.substack.com/',
  book: 'https://do4ds.com',
  github: 'https://github.com/alexkgold',
  linkedin: 'https://www.linkedin.com/in/alexkgold/',
  speakerdeck: 'https://speakerdeck.com/akgold',
};

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) => +b.data.date - +a.data.date;

export const currentWriting = async () => (await getCollection('writing', (w) => !w.data.archived)).sort(newestFirst);
export const archivedWriting = async () => (await getCollection('writing', (w) => w.data.archived)).sort(newestFirst);
export const allTalks = async () => (await getCollection('talks')).sort(newestFirst);
